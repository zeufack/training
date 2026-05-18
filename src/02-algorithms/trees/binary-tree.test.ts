import { describe, it, expect } from "vitest";
import {
  TreeNode,
  inorder,
  preorder,
  postorder,
  levelOrder,
  maxDepth,
} from "./binary-tree.js";

//       1
//      / \
//     2   3
//    / \   \
//   4   5   6
const buildSample = (): TreeNode<number> => {
  const four = new TreeNode(4);
  const five = new TreeNode(5);
  const two = new TreeNode(2, four, five);
  const six = new TreeNode(6);
  const three = new TreeNode(3, null, six);
  return new TreeNode(1, two, three);
};

describe("binary tree traversals", () => {
  it("inorder", () => {
    expect(inorder(buildSample())).toEqual([4, 2, 5, 1, 3, 6]);
  });
  it("preorder", () => {
    expect(preorder(buildSample())).toEqual([1, 2, 4, 5, 3, 6]);
  });
  it("postorder", () => {
    expect(postorder(buildSample())).toEqual([4, 5, 2, 6, 3, 1]);
  });
  it("levelOrder", () => {
    expect(levelOrder(buildSample())).toEqual([[1], [2, 3], [4, 5, 6]]);
  });
  it("maxDepth", () => {
    expect(maxDepth(buildSample())).toBe(3);
    expect(maxDepth(null)).toBe(0);
  });
});
