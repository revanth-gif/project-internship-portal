export class AnalyticsService {
  
  static generateDepartmentCSV(data: any[]): string {
    const headers = ['Department', 'Active Students', 'Placed Candidates', 'Conversion Rate (%)'];
    const rows = data.map(d => `"${d.department}",${d.active},${d.placed},${d.conversion}`);
    return [headers.join(','), ...rows].join('\n');
  }

  static generatePlacementCSV(data: any[]): string {
    const headers = ['Company', 'Role Title', 'Stipend', 'Trust Score', 'Status'];
    const rows = data.map(c => `"${c.companyName}","${c.title}","${c.stipend}",${c.authenticityScore},"${c.status}"`);
    return [headers.join(','), ...rows].join('\n');
  }

}
