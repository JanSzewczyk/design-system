/** One entry of a branching history: a commit, a document version, a database branch point. */
export type BranchGraphNode = {
  /** Unique identifier of the entry, such as a commit hash. */
  id: string;
  /**
   * Identifiers of the entries this one was made from. The first one continues the branch, every further one is
   * merged into it. Empty for the first entry of a history.
   */
  parents: readonly string[];
};
