(() => {
  "use strict";

  const get = id => document.getElementById(id);
  const data = window.FILTER_CATALOG;
  const groupList = get("group-list");
  const familyList = get("family-list");
  const specList = get("spec-list");
  const itemQuery = get("item-query");
  const resultList = get("item-result-list");
  const viewerMessage = get("viewer-message");
  const modelControls = [...document.querySelectorAll("[data-mode], .camera-tools button")];
  const requests = new Map();
  const cache = new Map();
  const remembered = new Map();
  const rememberedGroup = new Map();
  let viewer;
  let viewerAvailable = true;
  let activeModel;
  let renderedGroup;
  let renderedFamily;
  let activeLoad = 0;

  function make(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content != null) element.textContent = content;
    return element;
  }

  function readPressure(value) {
    const pressure = String(value);
    return /^\d+$/.test(pressure) ? `CL${pressure}` : pressure;
  }

  function message(content) {
    viewerMessage.textContent = content || "";
    viewerMessage.hidden = !content;
  }

  function controlsEnabled(enabled) {
    modelControls.forEach(button => { button.disabled = !enabled; });
  }

  function showCatalog() {
    if (!data || !Array.isArray(data.models) || !data.models.length) {
      message("模型目录无法加载。请使用完整的网站文件夹。");
      controlsEnabled(false);
      return;
    }

    get("catalog-count").textContent = `${data.families.length} 类 · ${data.models.length} 个规格`;
    const groups = data.groups.map(group => {
      const button = make("button", "", group.name);
      button.type = "button";
      button.dataset.group = group.id;
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {
        clearItemSearch();
        const first = rememberedGroup.get(group.id) || data.models.find(model => model.group === group.id);
        if (first) select(first);
      });
      return button;
    });
    groupList.replaceChildren(...groups);
    enableArrowNavigation(groupList);
    enableArrowNavigation(familyList);
    enableArrowNavigation(specList);
    enableArrowNavigation(resultList);
    itemQuery.addEventListener("input", showItemResults);
    itemQuery.addEventListener("keydown", event => {
      if (event.key === "Escape") clearItemSearch();
      if (event.key === "Enter") resultList.querySelector("button")?.click();
      if (event.key === "ArrowDown" && !get("item-results").hidden) {
        resultList.querySelector("button")?.focus();
      }
    });
    window.addEventListener("hashchange", loadSelection);
    loadSelection();
  }

  function showFamilies(group) {
    const families = data.families.filter(family => family.group === group).map(family => {
      const count = data.models.filter(model => model.family === family.id).length;
      const button = make("button");
      button.type = "button";
      button.dataset.family = family.id;
      button.setAttribute("aria-pressed", "false");
      if (family.description) button.title = family.description;
      button.append(make("span", "family-name", family.name), make("span", "family-quantity", count));
      button.addEventListener("click", () => {
        const model = remembered.get(family.id) || data.models.find(entry => entry.family === family.id);
        if (model) select(model);
      });
      return button;
    });
    familyList.replaceChildren(...families);
  }

  function normalizeItem(value) {
    return String(value).normalize("NFKC").trim().toUpperCase().replace(/[\s_\-]/g, "");
  }

  function clearItemSearch() {
    itemQuery.value = "";
    showItemResults();
  }

  function showItemResults() {
    const query = normalizeItem(itemQuery.value);
    get("browse-models").hidden = Boolean(query);
    get("item-results").hidden = !query;
    if (!query) {
      resultList.replaceChildren();
      return;
    }

    const matches = [];
    for (const model of data.models) {
      const ids = (Array.isArray(model.items) ? model.items : []).map(String);
      const exact = ids.find(id => normalizeItem(id) === query);
      const partial = exact || ids.find(id => normalizeItem(id).includes(query));
      if (partial) matches.push({model, item:partial, exact:Boolean(exact)});
    }
    matches.sort((a, b) => Number(b.exact) - Number(a.exact));
    get("item-result-count").textContent = `${matches.length} 个规格`;
    if (!matches.length) {
      resultList.replaceChildren(make("p", "search-empty", "没有匹配的清单号"));
      return;
    }
    resultList.replaceChildren(...matches.map(({model, item}) => {
      const button = make("button");
      button.type = "button";
      button.dataset.model = model.id;
      button.append(make("span", "result-item", item));
      button.append(make("span", "result-model", `${model.name} · ${model.nps} · ${readPressure(model.class)}`));
      button.addEventListener("click", () => {
        clearItemSearch();
        select(model);
        get("model-title").scrollIntoView({block:"nearest"});
      });
      return button;
    }));
  }

  function enableArrowNavigation(list) {
    list.addEventListener("keydown", event => {
      const buttons = [...list.querySelectorAll("button")];
      const index = buttons.indexOf(document.activeElement);
      if (index < 0) return;
      const step = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[event.key];
      if (step) buttons[(index + step + buttons.length) % buttons.length].focus();
      else if (event.key === "Home") buttons[0].focus();
      else if (event.key === "End") buttons.at(-1).focus();
      else return;
      event.preventDefault();
    });
  }

  function loadSelection() {
    const id = location.hash.slice(1);
    const model = data.models.find(entry => entry.id === id) || data.models[0];
    select(model, false);
  }

  function select(model, recordHistory = true) {
    if (activeModel?.id === model.id) return;
    activeModel = model;
    remembered.set(model.family, model);
    rememberedGroup.set(model.group, model);
    if (recordHistory && location.hash !== `#${model.id}`) location.hash = model.id;
    showSelection(model);
    showModel(model);
  }

  function showSelection(model) {
    if (renderedGroup !== model.group) {
      showFamilies(model.group);
      renderedGroup = model.group;
    }
    groupList.querySelectorAll("button").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.group === model.group));
    });
    familyList.querySelectorAll("button").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.family === model.family));
    });
    if (renderedFamily !== model.family) {
      const models = data.models.filter(entry => entry.family === model.family);
      get("family-count").textContent = `${models.length} 个`;
      specList.replaceChildren(...models.map(entry => {
        const button = make("button");
        button.type = "button";
        button.dataset.model = entry.id;
        const duplicated = models.some(other => other.id !== entry.id && other.nps === entry.nps && other.class === entry.class);
        const detail = duplicated ? `第 ${entry.page} 页` : (model.group !== "filters" ? entry.connection : "");
        const spec = make("span", "spec-nps", entry.nps);
        if (detail) spec.append(make("small", "spec-variant", detail));
        button.append(spec, make("span", "spec-class", readPressure(entry.class)));
        button.title = [entry.name, entry.material, entry.connection, `图纸第 ${entry.page} 页`].filter(Boolean).join(" · ");
        button.addEventListener("click", () => select(entry));
        return button;
      }));
      renderedFamily = model.family;
    }
    specList.querySelectorAll("button").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.model === model.id));
    });

    const pressure = readPressure(model.class);
    const family = data.families.find(entry => entry.id === model.family);
    get("model-title").textContent = model.name;
    get("model-overline").textContent = [family?.name, model.nps, pressure].filter(Boolean).join(" / ");
    const connection = get("connection-chip");
    connection.textContent = model.connection || "";
    connection.hidden = !model.connection;

    const summary = get("selection-summary");
    summary.textContent = [model.nps, pressure, model.connection, model.material].filter(Boolean).join(" · ");
    summary.hidden = false;
    const stepDownload = get("step-download");
    stepDownload.hidden = !model.step;
    if (model.step) stepDownload.href = model.step;
    else stepDownload.removeAttribute("href");
    const dimensions = (model.dimensions || []).map(dimension => {
      const row = make("div");
      const title = dimension.key ? `${dimension.key} · ${dimension.label}` : dimension.label;
      row.append(make("dt", "", title), make("dd", "", dimension.value));
      return row;
    });
    get("dimension-list").replaceChildren(...dimensions);

    get("source-section").hidden = !model.page;
    get("source-page").textContent = model.page ? `${model.sourceDocument || "总装图"}第 ${model.page} 页` : "";
    const itemIds = Array.isArray(model.items) ? model.items : [];
    const itemText = itemIds.join(" / ");
    const manyItems = itemIds.length > 14;
    get("source-items").textContent = itemText && !manyItems ? `图纸 Item ${itemText}` : "";
    const itemDetails = get("source-item-details");
    itemDetails.hidden = !manyItems;
    itemDetails.open = false;
    get("source-item-summary").textContent = manyItems ? `查看 ${itemIds.length} 个图纸 Item` : "";
    get("source-item-all").textContent = manyItems ? itemText : "";
    const notes = Array.isArray(model.sourceNotes) ? model.sourceNotes : [model.sourceNotes];
    get("source-notes").replaceChildren(...notes.filter(Boolean).map(note => make("li", "", note)));

    get("flow-label").textContent = { right: "流向从左至右", left: "流向从右至左", bidirectional: "图纸未标流向" }[model.flow] || "";
  }

  function requestAsset(model) {
    if (cache.has(model.id)) {
      const asset = cache.get(model.id);
      cache.delete(model.id);
      cache.set(model.id, asset);
      return Promise.resolve(asset);
    }
    if (requests.has(model.id)) return requests.get(model.id);
    const request = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = model.asset;
      script.async = true;
      script.onload = () => {
        script.remove();
        const registry = window.FILTER_ASSETS || {};
        const asset = registry[model.id];
        if (!asset?.parts?.length) {
          reject(new Error(`Empty asset for ${model.id}`));
          return;
        }
        delete registry[model.id];
        cache.set(model.id, asset);
        if (cache.size > 3) cache.delete(cache.keys().next().value);
        resolve(asset);
      };
      script.onerror = () => {
        script.remove();
        reject(new Error(`Could not load ${model.asset}`));
      };
      document.head.append(script);
    }).finally(() => requests.delete(model.id));
    requests.set(model.id, request);
    return request;
  }

  async function showModel(model) {
    const load = ++activeLoad;
    controlsEnabled(false);
    get("part-list").replaceChildren();
    if (!viewerAvailable) return;

    message("正在加载 3D 模型…");
    try {
      viewer ||= window.createFilterViewer();
    } catch (error) {
      console.error(error);
      viewerAvailable = false;
      message("3D 视图需要启用 WebGL 的浏览器。当前仍可查看图纸规格。");
      return;
    }
    viewer.clear();
    try {
      const asset = await requestAsset(model);
      if (load !== activeLoad) return;
      viewer.load(asset.parts, model.defaultView);
      const parts = asset.parts.map(part => {
        const entry = make("li");
        const dot = make("span", "part-dot");
        dot.style.backgroundColor = part.color || "";
        dot.setAttribute("aria-hidden", "true");
        entry.append(dot, make("span", "", part.name || part.id));
        return entry;
      });
      get("part-list").replaceChildren(...parts);
      controlsEnabled(true);
      message("");
    } catch (error) {
      if (load !== activeLoad) return;
      console.error(error);
      message("该规格的 3D 模型加载失败。刷新可重试，图纸规格仍可查看。");
    }
  }

  showCatalog();
})();
