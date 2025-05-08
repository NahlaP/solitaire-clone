export function isFieldEditable({
  isEditor,
  statusId,
  editableStatuses = [0, 3, 4, 5],
}: {
  isEditor: boolean;
  statusId?: number;
  editableStatuses?: number[];
}): boolean {
  return isEditor && editableStatuses.includes(statusId || 0);
}