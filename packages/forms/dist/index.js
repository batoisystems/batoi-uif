// src/index.ts
import { emit } from "@batoi/uif-core/runtime";
import { isSafeURL, swapTrustedHTML } from "@batoi/uif-dom";
import { cancelRequest, request } from "@batoi/uif-net";
var ruleHandlers = {
  required: (value) => value.trim().length > 0,
  email: (value) => value === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
  number: (value) => value === "" || !Number.isNaN(Number(value)),
  integer: (value) => value === "" || /^-?\d+$/.test(value),
  min: (value, arg) => value === "" || Number(value) >= Number(arg),
  max: (value, arg) => value === "" || Number(value) <= Number(arg),
  minLength: (value, arg) => value.length >= Number(arg),
  maxLength: (value, arg) => value.length <= Number(arg),
  pattern: (value, arg) => {
    try {
      return new RegExp(arg ?? "").test(value);
    } catch {
      return false;
    }
  },
  sameAs: (value, arg, form2) => {
    const other = arg ? form2.elements.namedItem(arg) : null;
    return other instanceof HTMLInputElement || other instanceof HTMLTextAreaElement ? value === other.value : false;
  }
};
var asyncRuleHandlers = /* @__PURE__ */ new Map();
var fieldAdapters = /* @__PURE__ */ new Map();
var validationMessages = /* @__PURE__ */ new Map();
var formControllers = /* @__PURE__ */ new WeakMap();
var repeatableControllers = /* @__PURE__ */ new WeakMap();
var validationControllers = /* @__PURE__ */ new WeakMap();
var submitKeys = /* @__PURE__ */ new WeakMap();
var MAX_ERROR_FIELDS = 100;
var MAX_ERROR_MESSAGE_LENGTH = 2e3;
var fieldIdSequence = 0;
function registerAsyncRule(name, handler) {
  asyncRuleHandlers.set(name, handler);
}
function registerFieldAdapter(name, adapter) {
  fieldAdapters.set(name, adapter);
}
function registerValidationMessage(name, handler) {
  validationMessages.set(name, handler);
}
function abortError() {
  return new DOMException("Form validation aborted", "AbortError");
}
function isAbortError(error) {
  return error instanceof DOMException && error.name === "AbortError";
}
function fieldName(fieldEl) {
  return fieldEl.name || fieldEl.id || "field";
}
function fieldAdapterName(fieldEl) {
  return fieldEl.dataset.uifFieldAdapter || (fieldEl instanceof HTMLInputElement ? fieldEl.type : fieldEl.tagName.toLowerCase());
}
function fieldValue(fieldEl) {
  const adapter = fieldAdapters.get(fieldAdapterName(fieldEl));
  if (adapter) return adapter(fieldEl);
  if (fieldEl instanceof HTMLInputElement) {
    if (fieldEl.type === "checkbox") return fieldEl.checked ? fieldEl.value || "on" : "";
    if (fieldEl.type === "radio") {
      const checked = fieldEl.form?.querySelector(`input[type="radio"][name="${cssEscape(fieldEl.name)}"]:checked`);
      return checked?.value ?? "";
    }
    if (fieldEl.type === "file") return Array.from(fieldEl.files ?? []).map((file) => file.name).join(",");
  }
  if (fieldEl instanceof HTMLSelectElement && fieldEl.multiple) {
    return Array.from(fieldEl.selectedOptions).map((option) => option.value).join(",");
  }
  return fieldEl.value;
}
function validationMessage(fieldEl, rule, arg) {
  return validationMessages.get(rule)?.(fieldEl, rule, arg) ?? `${fieldName(fieldEl)} failed ${rule}`;
}
function cssEscape(value) {
  return typeof CSS !== "undefined" && typeof CSS.escape === "function" ? CSS.escape(value) : value.replace(/["\\#.;,[\]=:]/g, "\\$&");
}
function resolveFormTarget(formEl) {
  const expr = formEl.dataset.uifTarget;
  if (!expr) return null;
  if (expr === "self") return formEl;
  if (expr === "parent") return formEl.parentElement;
  try {
    if (expr.startsWith("closest:")) return formEl.closest(expr.slice(8));
    return document.querySelector(expr);
  } catch {
    return null;
  }
}
function queryTarget(selector) {
  if (!selector) return null;
  try {
    return document.querySelector(selector);
  } catch {
    return null;
  }
}
function normalizedErrors(errors) {
  return Object.fromEntries(Object.entries(errors).slice(0, MAX_ERROR_FIELDS).map(([name, messages]) => [name, messages.slice(0, 10).map((message) => String(message).slice(0, MAX_ERROR_MESSAGE_LENGTH))]));
}
function ensureFieldId(field, name) {
  if (!field.id) field.id = `uif-field-${cssEscape(name).replace(/\\/g, "-")}-${++fieldIdSequence}`;
  return field.id;
}
function ownTarget(target, scope) {
  if (scope && target && target !== scope.root && !scope.root.contains(target)) throw new Error("UIF_FORM_TARGET_SCOPE");
  return target;
}
function swap(target, html, mode = "inner", scope) {
  if (!target) return;
  ownTarget(target, scope);
  const safeMode = ["inner", "outer", "append", "prepend", "before", "after"].includes(mode) ? mode : "inner";
  if (scope && target === scope.root && ["outer", "before", "after"].includes(safeMode)) throw new Error("UIF_FORM_ROOT_REPLACEMENT");
  const parent = target.parentElement;
  swapTrustedHTML(target, html, safeMode);
  const affected = ["outer", "before", "after"].includes(safeMode) ? parent : target;
  if (scope && affected && (affected === scope.root || scope.root.contains(affected))) scope.afterSwap?.(affected);
}
function validateField(fieldEl) {
  const form2 = fieldEl.form;
  const spec = fieldEl.dataset.uifRule;
  if (!form2 || !spec) return [];
  const value = fieldValue(fieldEl);
  const errors = spec.split("|").flatMap((ruleSpec) => {
    const [name, ...rest] = ruleSpec.split(":");
    const arg = rest.join(":") || void 0;
    const passed = ruleHandlers[name]?.(value, arg, form2, fieldEl) ?? true;
    return passed ? [] : [validationMessage(fieldEl, name, arg)];
  });
  fieldEl.setAttribute("aria-invalid", String(errors.length > 0));
  return errors;
}
function validateForm(formEl) {
  const errors = {};
  formEl.querySelectorAll("[data-uif-rule]").forEach((field) => {
    const fieldErrors = validateField(field);
    if (fieldErrors.length) errors[fieldName(field)] = fieldErrors;
  });
  return errors;
}
function clearErrors(formEl) {
  formEl.querySelectorAll(".uif-error").forEach((el) => el.remove());
  formEl.querySelectorAll(".uif-error-summary").forEach((el) => el.remove());
  formEl.querySelectorAll('[aria-invalid="true"]').forEach((el) => {
    el.setAttribute("aria-invalid", "false");
    const describedBy = (el.getAttribute("aria-describedby") || "").split(/\s+/).filter((id) => id && !id.endsWith("-error")).join(" ");
    if (describedBy) el.setAttribute("aria-describedby", describedBy);
    else el.removeAttribute("aria-describedby");
  });
}
function showErrors(formEl, errors) {
  renderErrors(formEl, errors, true);
}
function renderErrors(formEl, errors, announce) {
  Object.entries(normalizedErrors(errors)).forEach(([name, messages]) => {
    const field = formEl.elements.namedItem(name);
    const fieldEl = field instanceof HTMLElement ? field : formEl.querySelector(`#${cssEscape(name)}`);
    if (!fieldEl) return;
    const msg = document.createElement("div");
    msg.className = "uif-error";
    msg.id = `${ensureFieldId(fieldEl, name)}-error`;
    msg.textContent = messages[0] ?? "Invalid value";
    if (announce) msg.setAttribute("role", "alert");
    fieldEl.setAttribute("aria-invalid", "true");
    const describedBy = new Set((fieldEl.getAttribute("aria-describedby") ?? "").split(/\s+/).filter(Boolean));
    describedBy.add(msg.id);
    fieldEl.setAttribute("aria-describedby", [...describedBy].join(" "));
    fieldEl.insertAdjacentElement("afterend", msg);
  });
}
function showErrorSummary(formEl, errors) {
  return renderErrorSummary(formEl, errors, false);
}
function renderErrorSummary(formEl, errors, focus) {
  const entries = Object.entries(normalizedErrors(errors));
  if (!entries.length) return null;
  const summary = document.createElement("div");
  summary.className = "uif-error-summary";
  const heading = document.createElement("strong");
  heading.textContent = `Please correct ${entries.length} field${entries.length === 1 ? "" : "s"}.`;
  if (focus) {
    summary.tabIndex = -1;
    summary.setAttribute("role", "group");
    summary.setAttribute("aria-label", heading.textContent);
  } else summary.setAttribute("role", "alert");
  const list = document.createElement("ul");
  entries.forEach(([name, messages]) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    const field = formEl.elements.namedItem(name);
    const fieldEl = field instanceof HTMLElement ? field : field instanceof RadioNodeList && field.item(0) instanceof HTMLElement ? field.item(0) : formEl.querySelector(`#${cssEscape(name)}`);
    link.textContent = messages[0] ?? "Invalid value";
    if (fieldEl) {
      link.href = `#${encodeURIComponent(ensureFieldId(fieldEl, name))}`;
      link.addEventListener("click", (event) => {
        event.preventDefault();
        fieldEl.focus();
      });
      item.append(link);
    } else item.textContent = link.textContent;
    list.append(item);
  });
  summary.append(heading, list);
  formEl.prepend(summary);
  if (focus) summary.focus();
  return summary;
}
async function validateFormAsync(formEl) {
  validationControllers.get(formEl)?.abort();
  const controller = new AbortController();
  validationControllers.set(formEl, controller);
  try {
    const errors = validateForm(formEl);
    const asyncFields = Array.from(formEl.querySelectorAll("[data-uif-validate-async]"));
    await Promise.all(
      asyncFields.map(async (field) => {
        if (controller.signal.aborted) throw abortError();
        const name = fieldName(field);
        const handler = asyncRuleHandlers.get(field.dataset.uifValidateAsync || "");
        const fieldErrors = handler ? await handler(field, formEl, controller.signal) : [];
        if (controller.signal.aborted) throw abortError();
        if (fieldErrors.length) errors[name] = [...errors[name] ?? [], ...fieldErrors];
      })
    );
    if (controller.signal.aborted) throw abortError();
    return normalizedErrors(errors);
  } finally {
    if (validationControllers.get(formEl) === controller) validationControllers.delete(formEl);
  }
}
function setFormState(formEl, state, detail = {}) {
  formEl.dataset.uifState = state;
  if (state === "submitting") formEl.setAttribute("aria-busy", "true");
  else formEl.removeAttribute("aria-busy");
  emit(`uif:form-${state}`, { form: formEl, ...detail }, formEl);
}
function formRequest(formEl, url, method) {
  const data = new FormData(formEl);
  if (method !== "GET" && method !== "HEAD") return { url, body: data };
  const target = new URL(url, window.location.href);
  data.forEach((value, name) => target.searchParams.append(name, typeof value === "string" ? value : value.name));
  return { url: target.href };
}
function initRepeatableGroup(root) {
  const existing = repeatableControllers.get(root);
  if (existing) return existing;
  const listener = (event) => {
    const action = event.target instanceof HTMLElement ? event.target.closest("[data-uif-repeat-action]") : null;
    if (!action) return;
    const template = root.querySelector('template[data-uif-role="template"]');
    const list = root.querySelector('[data-uif-role="items"]') || root;
    if (action.dataset.uifRepeatAction === "add" && template) list.append(template.content.cloneNode(true));
    if (action.dataset.uifRepeatAction === "remove") action.closest('[data-uif-role="item"]')?.remove();
  };
  root.addEventListener("click", listener);
  const controller = {
    refresh() {
    },
    destroy() {
      root.removeEventListener("click", listener);
      if (repeatableControllers.get(root) === controller) repeatableControllers.delete(root);
    }
  };
  repeatableControllers.set(root, controller);
  return controller;
}
function initForm(formEl) {
  return mountForm(formEl);
}
function initScopedForm(formEl, options) {
  if (formEl !== options.root && !options.root.contains(formEl)) throw new Error("UIF_FORM_TARGET_SCOPE");
  return mountForm(formEl, options);
}
function mountForm(formEl, scope) {
  const existing = formControllers.get(formEl);
  if (existing) return existing;
  const listenerController = new AbortController();
  const repeatables = /* @__PURE__ */ new Set();
  let destroyed = false;
  let revision = 0;
  formEl.dataset.uifState ||= "idle";
  const refresh = () => formEl.querySelectorAll('[data-uif="repeatable"]').forEach((root) => repeatables.add(initRepeatableGroup(root)));
  refresh();
  const markDirty = (event) => {
    const field = event.target instanceof HTMLElement ? event.target.closest("input,select,textarea") : null;
    field?.setAttribute("data-uif-dirty", "true");
    formEl.dataset.uifDirty = "true";
    emit("uif:form-dirty", { form: formEl, field }, formEl);
  };
  formEl.addEventListener("input", markDirty, { signal: listenerController.signal });
  formEl.addEventListener("change", markDirty, { signal: listenerController.signal });
  formEl.addEventListener(
    "blur",
    (event) => {
      const field = event.target instanceof HTMLElement ? event.target.closest("input,select,textarea") : null;
      field?.setAttribute("data-uif-touched", "true");
      emit("uif:form-touched", { form: formEl, field }, formEl);
    },
    { capture: true, signal: listenerController.signal }
  );
  formEl.addEventListener("submit", async (event) => {
    event.preventDefault();
    const operation = ++revision;
    const previous = submitKeys.get(formEl);
    if (previous) cancelRequest(previous);
    clearErrors(formEl);
    if (formEl.dataset.uifValidate !== "false") {
      let errors;
      try {
        errors = await validateFormAsync(formEl);
      } catch (error) {
        if (isAbortError(error)) return;
        if (!destroyed && operation === revision) {
          setFormState(formEl, "error", { error });
        }
        return;
      }
      if (destroyed || operation !== revision) return;
      if (Object.keys(errors).length) {
        renderErrors(formEl, errors, false);
        renderErrorSummary(formEl, errors, true);
        setFormState(formEl, "error", { errors });
        return;
      }
    }
    if (destroyed || operation !== revision || scope && !scope.root.contains(formEl)) return;
    setFormState(formEl, "submitting");
    const url = formEl.dataset.uifSrc || formEl.getAttribute("action") || window.location.href;
    if (!isSafeURL(url, { context: "network", allowHash: false, sameOrigin: formEl.dataset.uifAllowCrossOrigin !== "true", requireCapability: formEl.dataset.uifAllowCrossOrigin === "true" })) {
      const error = new Error("Batoi UIF blocked an unsafe form action URL");
      setFormState(formEl, "error", { error });
      return;
    }
    const requestedMethod = (formEl.dataset.uifMethod || formEl.getAttribute("method") || "POST").toUpperCase();
    const method = ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE"].includes(requestedMethod) ? requestedMethod : "POST";
    const submission = formRequest(formEl, url, method);
    const key = submitKeys.get(formEl) || `form:${formEl.id || formEl.name || Math.random().toString(36).slice(2)}`;
    submitKeys.set(formEl, key);
    try {
      const result = await request(submission.url, {
        method,
        body: submission.body,
        key
      });
      if (destroyed || operation !== revision || scope && !scope.root.contains(formEl)) return;
      const target = ownTarget(resolveFormTarget(formEl), scope);
      const mode = formEl.dataset.uifSwap || "inner";
      const responseTarget = typeof result !== "string" && result?.target ? ownTarget(queryTarget(result.target), scope) : target;
      if (typeof result !== "string" && result?.focus) ownTarget(queryTarget(result.focus), scope);
      if (typeof result === "string") {
        swap(target, result, mode, scope);
      } else if (result?.errors) {
        const errors = normalizedErrors(result.errors);
        renderErrors(formEl, errors, false);
        renderErrorSummary(formEl, errors, true);
        setFormState(formEl, "error", { errors });
        return;
      } else if (result?.html !== void 0) {
        swap(responseTarget, result.html, result.swap || mode, scope);
      }
      if (destroyed || operation !== revision) return;
      if (typeof result !== "string" && result?.focus) ownTarget(queryTarget(result.focus), scope)?.focus();
      setFormState(formEl, "success");
    } catch (error) {
      if (isAbortError(error) || destroyed || operation !== revision) return;
      setFormState(formEl, "error", { error });
    }
  }, { signal: listenerController.signal });
  formEl.addEventListener("reset", () => {
    revision++;
    validationControllers.get(formEl)?.abort();
    const key = submitKeys.get(formEl);
    if (key) cancelRequest(key);
    clearErrors(formEl);
    formEl.querySelectorAll("[data-uif-dirty],[data-uif-touched]").forEach((field) => {
      field.removeAttribute("data-uif-dirty");
      field.removeAttribute("data-uif-touched");
    });
    delete formEl.dataset.uifDirty;
    setFormState(formEl, "idle");
  }, { signal: listenerController.signal });
  const controller = {
    refresh,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      revision++;
      formEl.removeAttribute("aria-busy");
      if (formEl.dataset.uifState === "submitting") formEl.dataset.uifState = "idle";
      listenerController.abort();
      validationControllers.get(formEl)?.abort();
      validationControllers.delete(formEl);
      const key = submitKeys.get(formEl);
      if (key) cancelRequest(key);
      submitKeys.delete(formEl);
      repeatables.forEach((repeatable) => repeatable.destroy());
      repeatables.clear();
      if (formControllers.get(formEl) === controller) formControllers.delete(formEl);
    }
  };
  formControllers.set(formEl, controller);
  return controller;
}
var form = {
  name: "form",
  init: initForm
};
export {
  clearErrors,
  form,
  initForm,
  initRepeatableGroup,
  initScopedForm,
  registerAsyncRule,
  registerFieldAdapter,
  registerValidationMessage,
  showErrorSummary,
  showErrors,
  validateField,
  validateForm,
  validateFormAsync
};
