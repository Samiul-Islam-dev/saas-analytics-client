export const downloadCsv = (filename, rows, columns) => {
  const header = columns.map((column) => column.label).join(',');
  const lines = rows.map((row) => columns.map((column) => column.value(row)).join(','));
  const blob = new Blob([[header, ...lines].join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};
