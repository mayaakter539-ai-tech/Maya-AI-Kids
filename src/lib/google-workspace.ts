import { google } from 'googleapis';

// This is a simplified wrapper. In a real app, you would handle 
// token refreshing and proper authentication.
export async function getTasksApi(accessToken: string) {
  const auth = new google.auth.OAuth2();
  auth.setCredentials({ access_token: accessToken });
  return google.tasks({ version: 'v1', auth });
}

export async function getClassroomApi(accessToken: string) {
  const auth = new google.auth.OAuth2();
  auth.setCredentials({ access_token: accessToken });
  return google.classroom({ version: 'v1', auth });
}
