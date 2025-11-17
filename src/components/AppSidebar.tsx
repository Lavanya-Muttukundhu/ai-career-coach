import { FileText, LogOut, PenTool, Target, MessageSquare, Briefcase } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

interface AppSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  onLogout: () => void;
}

const sections = [
  { id: "resume-builder", title: "Resume Builder", icon: PenTool },
  { id: "job-match", title: "Job Match Analyzer", icon: Target },
  { id: "ats-scoring", title: "ATS Score Analyzer", icon: FileText },
  { id: "interview-prep", title: "Interview Prep", icon: MessageSquare },
  { id: "portfolio-builder", title: "Portfolio Builder", icon: Briefcase },
];

export function AppSidebar({ activeSection, onSectionChange, onLogout }: AppSidebarProps) {
  return (
    <Sidebar className="w-60">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Career Assistant</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {sections.map((section) => (
                <SidebarMenuItem key={section.id}>
                  <SidebarMenuButton
                    onClick={() => onSectionChange(section.id)}
                    className={activeSection === section.id ? "bg-muted text-primary font-medium" : "hover:bg-muted/50"}
                  >
                    <section.icon className="mr-2 h-4 w-4" />
                    <span>{section.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              
              <SidebarMenuItem>
                <SidebarMenuButton onClick={onLogout} className="hover:bg-destructive/10 text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
