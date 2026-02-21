function dijkstra(graph, start) {
  const distances = {};
  const visited = new Set();
  const queue = [start];

  for (const node in graph) {
    distances[node] = Infinity;
  }

  distances[start] = 0;

  while(queue.length > 0) {}
}
