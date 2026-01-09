// File: src/utils/formatting.ts
export const formatDate = (isoString: string): string => {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

export const getReadStateColor = (state: string): string => {
  switch (state) {
    case 'COMPLETED':
      return '#10B981';
    case 'IN_PROGRESS':
      return '#F59E0B';
    default:
      return '#6B7280';
  }
};