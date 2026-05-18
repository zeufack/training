/**
 * Binary tree — minimal generic implementation + classic traversals.
 *
 * Time complexities:
 *  - Any traversal: O(n)
 *  - Space: O(h) for recursive (h = height); worst case O(n) for skewed trees.
 */

export class TreeNode<T> {
  constructor(
    public value: T,
    public left: TreeNode<T> | null = null,
    public right: TreeNode<T> | null = null,
  ) {}
}

export function inorder<T>(root: TreeNode<T> | null): T[] {
  const out: T[] = [];
  const walk = (node: TreeNode<T> | null): void => {
    if (!node) return;
    walk(node.left);
    out.push(node.value);
    walk(node.right);
  };
  walk(root);
  return out;
}

export function preorder<T>(root: TreeNode<T> | null): T[] {
  const out: T[] = [];
  const walk = (node: TreeNode<T> | null): void => {
    if (!node) return;
    out.push(node.value);
    walk(node.left);
    walk(node.right);
  };
  walk(root);
  return out;
}

export function postorder<T>(root: TreeNode<T> | null): T[] {
  const out: T[] = [];
  const walk = (node: TreeNode<T> | null): void => {
    if (!node) return;
    walk(node.left);
    walk(node.right);
    out.push(node.value);
  };
  walk(root);
  return out;
}

/** Level-order traversal (BFS). */
export function levelOrder<T>(root: TreeNode<T> | null): T[][] {
  if (!root) return [];
  const out: T[][] = [];
  let queue: TreeNode<T>[] = [root];
  while (queue.length > 0) {
    const level: T[] = [];
    const next: TreeNode<T>[] = [];
    for (const node of queue) {
      level.push(node.value);
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    out.push(level);
    queue = next;
  }
  return out;
}

export function maxDepth<T>(root: TreeNode<T> | null): number {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}
