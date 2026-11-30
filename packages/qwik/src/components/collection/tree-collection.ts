import {
  type FilePathTreeNode,
  TreeCollection,
  type TreeCollectionOptions,
  type TreeNode,
  filePathToTree,
} from '@zag-js/collection'

export type {
  TreeCollection,
  TreeNode,
  TreeCollectionOptions,
  FilePathTreeNode,
  FlatTreeNode,
} from '@zag-js/collection'

/**
 * `TreeCollection` is a plain class instance with no framework reactivity, constructed once
 * and handed straight into a tree-view/cascade-select machine's `collection` prop inside a
 * `Root` component's machine-props getter (never through a context provider or as a
 * standalone `component$` prop -- see `use-tree-view.ts`).
 */
export const createTreeCollection = <T extends TreeNode>(options: TreeCollectionOptions<T>): TreeCollection<T> =>
  new TreeCollection(options)

export const createFileTreeCollection = (paths: string[]): TreeCollection<FilePathTreeNode> => filePathToTree(paths)
