import type { Applications, Interview } from "@/types/applications";
export interface UpcomingInterviewItem { application: Applications; interview: Interview; }
export function getUpcomingInterviews(applications: Applications[], now: string, limit=5): UpcomingInterviewItem[] {
  return applications.flatMap(application => (application.interviews??[]).map(interview=>({application,interview})))
    .filter(({application,interview})=>application.status !== "Rejected" && interview.at>=now).sort((a,b)=>a.interview.at.localeCompare(b.interview.at)).slice(0,limit);
}
export function getInterviewsWithinDays(applications: Applications[], now: string, days=7): UpcomingInterviewItem[] {
  const end=new Date(now); end.setDate(end.getDate()+days);
  const endISO=`${end.getFullYear()}-${String(end.getMonth()+1).padStart(2,"0")}-${String(end.getDate()).padStart(2,"0")}T23:59`;
  return getUpcomingInterviews(applications,now,100).filter(({interview})=>interview.at<=endISO);
}
