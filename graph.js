// Git-graph geometry, shared by the page (index.html) and the README image (build.mjs).
//
// Row 0 is HEAD, where every branch is merged. Each branch keeps its own lane from
// HEAD down to its oldest commit, then curves back to the main lane where it forked.
globalThis.layoutGraph = function (branches, { row, lane, pad }) {
  const x = (i) => pad + i * lane;
  const y = (r) => r * row + row / 2;
  const nodes = [{ x: x(0), y: y(0), branch: null, id: null }];
  const paths = [];
  let r = 1;

  branches.forEach((branch, i) => {
    const lx = x(i + 1);
    branch.skills.forEach((skill) => {
      nodes.push({ x: lx, y: y(r), branch: branch.id, id: skill.id });
      r += 1;
    });
    const top = y(0);
    const last = y(r - 1);
    const fork = y(r);
    const d =
      `M${x(0)} ${top}C${x(0)} ${top + row * 0.6} ${lx} ${top + row * 0.4} ${lx} ${top + row}` +
      `L${lx} ${last}C${lx} ${last + row * 0.6} ${x(0)} ${fork - row * 0.6} ${x(0)} ${fork}`;
    paths.push({ branch: branch.id, d });
  });

  const end = y(r);
  return {
    nodes,
    paths,
    trunk: `M${x(0)} ${y(0)}L${x(0)} ${end}`,
    root: { x: x(0), y: end },
    width: x(branches.length) + pad,
    height: (r + 1) * row,
  };
};
