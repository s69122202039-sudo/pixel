// Graph: Vertex คือหน้าเว็บ และ Edge คือลิงก์เชื่อมระหว่างหน้า
const graph = {
  Home: ["Products", "Graph", "Tree"],
  Products: ["Home", "Category", "Detail"],
  Graph: ["Home", "Tree"],
  Tree: ["Home", "Graph", "Category"],
  Category: ["Products", "Detail"],
  Detail: ["Products"]
};
// น้ำหนักแทนจำนวนคลิกโดยประมาณของแต่ละเส้นเชื่อม (Weighted Graph)
const weighted = {
  Home: {Products: 1, Graph: 1, Tree: 1},
  Products: {Home: 1, Category: 2, Detail: 3},
  Graph: {Home: 1, Tree: 1},
  Tree: {Home: 1, Graph: 1, Category: 2},
  Category: {Products: 2, Detail: 1},
  Detail: {Products: 3}
};
function bfs(start, goal) {
  const queue = [[start]], visited = new Set([start]);
  while (queue.length) {
    const path = queue.shift(), node = path[path.length - 1];
    if (node === goal) return path;
    for (const next of graph[node]) if (!visited.has(next)) {
      visited.add(next); queue.push([...path, next]);
    }
  }
  return null;
}
function dijkstra(start, goal) {
  const dist = {}, prev = {}, unvisited = new Set(Object.keys(weighted));
  for (const node of unvisited) dist[node] = Infinity;
  dist[start] = 0;
  while (unvisited.size) {
    let current = null;
    for (const node of unvisited) if (current === null || dist[node] < dist[current]) current = node;
    if (current === null || dist[current] === Infinity) break;
    unvisited.delete(current);
    if (current === goal) break;
    for (const [next, weight] of Object.entries(weighted[current])) {
      const alt = dist[current] + weight;
      if (alt < dist[next]) { dist[next] = alt; prev[next] = current; }
    }
  }
  if (dist[goal] === Infinity) return null;
  const path = []; let at = goal;
  while (at) { path.unshift(at); at = prev[at]; }
  return {path, cost: dist[goal]};
}
const adjacency = document.getElementById("adjacency");
if (adjacency) adjacency.textContent = Object.entries(graph).map(([v, edges]) => `${v}: [${edges.join(", ")}]`).join("\\n");
const findPath = document.getElementById("findPath");
if (findPath) findPath.addEventListener("click", () => {
  const start = document.getElementById("startNode").value, end = document.getElementById("endNode").value;
  const path = bfs(start, end);
  document.getElementById("pathResult").textContent = path ? `${path.join(" → ")} (จำนวน ${path.length - 1} Edge)` : "ไม่พบเส้นทาง";
});
const findWeighted = document.getElementById("findWeighted");
if (findWeighted) findWeighted.addEventListener("click", () => {
  const start = document.getElementById("startNode").value, end = document.getElementById("endNode").value;
  const result = dijkstra(start, end);
  document.getElementById("weightedResult").textContent = result ? `${result.path.join(" → ")} | น้ำหนักรวม = ${result.cost}` : "ไม่พบเส้นทาง";
});
// Tree: Root > หมวดหมู่ (Parent) > สินค้า (Leaf)
const tree = {name:"Pixel Shop", children:[
  {name:"อุปกรณ์", children:[{name:"ดาบคริสตัล"},{name:"โล่ผู้พิทักษ์"}]},
  {name:"ยาและเวทมนตร์", children:[{name:"โพชั่นพลังชีวิต"}]},
  {name:"ตัวละครและวัตถุดิบ", children:[{name:"นักเวทฝึกหัด"},{name:"มังกรตัวจิ๋ว"},{name:"คริสตัลมรกต"}]}
]};
function preorder(node, out=[]) { out.push(node.name); (node.children||[]).forEach(child=>preorder(child,out)); return out; }
function breadthFirst(root) {
  const queue=[root], out=[];
  while(queue.length) { const node=queue.shift(); out.push(node.name); (node.children||[]).forEach(child=>queue.push(child)); }
  return out;
}
const pre = document.getElementById("preorder"), bfsBtn = document.getElementById("bfsTree");
if (pre) pre.addEventListener("click",()=>document.getElementById("treeResult").textContent="Preorder: "+preorder(tree).join(" → "));
if (bfsBtn) bfsBtn.addEventListener("click",()=>document.getElementById("treeResult").textContent="BFS: "+breadthFirst(tree).join(" → "));
