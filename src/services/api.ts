const API_BASE_URL = 'http://localhost:5000/api';

export class ApiClient {
  
  static async request(endpoint: string, options: RequestInit = {}) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...(options.headers || {})
        },
        ...options
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (err) {
      console.warn(`[ApiClient] Live backend API fallback activated for ${endpoint}:`, err);
      return null;
    }
  }

  // Auth API
  static async login(email: string, password: string) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  }

  // AI Resume Analysis
  static async analyzeResume(resumeText: string, targetRole: string) {
    return this.request('/ai/analyze-resume', {
      method: 'POST',
      body: JSON.stringify({ resumeText, targetRole })
    });
  }

  // AI Skill Gap
  static async getSkillGap(studentSkills: string[], requiredSkills: string[], roleTitle: string) {
    return this.request('/ai/skill-gap', {
      method: 'POST',
      body: JSON.stringify({ studentSkills, requiredSkills, roleTitle })
    });
  }

  // Admin Command Center Data
  static async getCommandCenterData() {
    return this.request('/command-center');
  }

  // Trigger Constraint 1 Notification Cron Runner
  static async triggerDeadlineCron() {
    return this.request('/notifications/trigger-cron', {
      method: 'POST'
    });
  }

}
