export function isFieldEditable({
  isEditor,
  statusId,
  editableStatuses = [0, 3, 4],
  isPreviousVersion = false,
}: {
  isEditor: boolean;
  statusId?: number;
  editableStatuses?: number[];
  isPreviousVersion?: boolean;
}): boolean {
  return isEditor && editableStatuses.includes(statusId || 0) && !isPreviousVersion;
}
