// Employee Dashboard - vanilla JS. Data loaded via fetch() from employees.json, then persisted in localStorage.
const $ = (id) => document.getElementById(id);
let employees = [];

async function loadEmployees() {
  const saved = localStorage.getItem("employees");
  if (saved) return JSON.parse(saved);
  try {
    const res = await fetch("employees.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (e) { $("error").textContent = "Could not load data: " + e.message; return []; }
}
const persist = () => localStorage.setItem("employees", JSON.stringify(employees));
const nextId = () => Math.max(0, ...employees.map((e) => e.id)) + 1;
const money = (n) => "₹" + Number(n).toLocaleString("en-IN");

function visible() {
  const q = $("search").value.toLowerCase(), dep = $("filter").value, key = $("sort").value;
  return employees.filter((e) => e.name.toLowerCase().includes(q) && (!dep || e.department === dep))
    .sort((a, b) => (key === "salary" ? b.salary - a.salary : a.name.localeCompare(b.name)));
}
function renderFilter() {
  const cur = $("filter").value, deps = [...new Set(employees.map((e) => e.department))];
  $("filter").innerHTML = '<option value="">All departments</option>' + deps.map((d) => `<option ${d === cur ? "selected" : ""}>${d}</option>`).join("");
}
function render() {
  renderFilter();
  $("rows").innerHTML = visible().map((e) => `<tr><td>${e.name}</td><td>${e.department}</td><td>${money(e.salary)}</td>
   <td><button data-a="view" data-id="${e.id}">Details</button> <button class="alt" data-a="edit" data-id="${e.id}">Edit</button>
   <button class="danger" data-a="del" data-id="${e.id}">Delete</button></td></tr>`).join("") || '<tr><td colspan="4">No employees</td></tr>';
}
function resetForm() { $("form").reset(); $("id").value = ""; $("saveBtn").textContent = "Add"; }

$("form").addEventListener("submit", (ev) => {
  ev.preventDefault();
  const data = { name: $("name").value.trim(), department: $("department").value.trim(), salary: Number($("salary").value), email: $("email").value.trim() };
  if (!data.name || data.salary < 0) return ($("error").textContent = "Invalid input");
  $("error").textContent = "";
  if ($("id").value) employees = employees.map((e) => (e.id === Number($("id").value) ? { ...e, ...data } : e));
  else employees.push({ id: nextId(), ...data });
  persist(); resetForm(); render();
});
$("resetBtn").onclick = resetForm;
["search", "filter", "sort"].forEach((id) => $(id).addEventListener("input", render));
$("rows").addEventListener("click", (ev) => {
  const b = ev.target.closest("button"); if (!b) return;
  const e = employees.find((x) => x.id === Number(b.dataset.id));
  if (b.dataset.a === "del" && confirm(`Delete ${e.name}?`)) { employees = employees.filter((x) => x.id !== e.id); persist(); render(); }
  if (b.dataset.a === "edit") { $("id").value = e.id; $("name").value = e.name; $("department").value = e.department; $("salary").value = e.salary; $("email").value = e.email; $("saveBtn").textContent = "Update"; }
  if (b.dataset.a === "view") { $("details").hidden = false; $("details").innerHTML = `<h3>${e.name}</h3><p>ID: ${e.id}<br>Department: ${e.department}<br>Salary: ${money(e.salary)}<br>Email: ${e.email}</p>`; }
});
loadEmployees().then((d) => { employees = d; render(); });
