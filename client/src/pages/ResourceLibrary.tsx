import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, BookOpen, Video, FileText, Sparkles } from "lucide-react";
import { useState } from "react";
import { AnimatedButton } from "@/components/AnimatedButton";
import { useToast } from "@/hooks/use-toast";

const resources = [
  {
    id: 1,
    title: "Customer Service Excellence Guide",
    type: "document",
    category: "Customer Service",
    aiSuggested: true,
    description: "Comprehensive guide covering best practices for exceptional customer service.",
  },
  {
    id: 2,
    title: "Effective Communication Video Series",
    type: "video",
    category: "Communication",
    aiSuggested: false,
    description: "10-part video series on mastering professional communication skills.",
  },
  {
    id: 3,
    title: "Product Knowledge Manual",
    type: "document",
    category: "Product",
    aiSuggested: true,
    description: "Complete product specifications and troubleshooting procedures.",
  },
  {
    id: 4,
    title: "Conflict Resolution Workshop",
    type: "course",
    category: "Problem Solving",
    aiSuggested: false,
    description: "Interactive workshop on handling difficult customer situations.",
  },
  {
    id: 5,
    title: "Email Templates Collection",
    type: "document",
    category: "Communication",
    aiSuggested: true,
    description: "Professional email templates for various customer scenarios.",
  },
  {
    id: 6,
    title: "Sales Techniques Masterclass",
    type: "video",
    category: "Sales",
    aiSuggested: false,
    description: "Advanced sales strategies and closing techniques.",
  },
];

const typeIcons = {
  document: FileText,
  video: Video,
  course: BookOpen,
};

export default function ResourceLibrary() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredResources = resources.filter(resource =>
    resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    resource.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Resource Library</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Searchable repository with AI-suggested learning materials
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search resources..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          data-testid="input-search-resources"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredResources.map((resource) => {
          const Icon = typeIcons[resource.type as keyof typeof typeIcons];
          return (
            <Card key={resource.id} className="hover-elevate relative" data-testid={`card-resource-${resource.id}`}>
              {resource.aiSuggested && (
                <div className="absolute -right-2 -top-2">
                  <Badge className="bg-primary text-primary-foreground gap-1">
                    <Sparkles className="h-3 w-3" />
                    AI Suggested
                  </Badge>
                </div>
              )}
              <CardHeader className="pb-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-base line-clamp-2">{resource.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {resource.description}
                </p>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    {resource.category}
                  </Badge>
                  <AnimatedButton 
                    size="sm" 
                    variant="ghost" 
                    data-testid={`button-view-${resource.id}`}
                    onClick={() => toast({
                      title: "Opening Resource",
                      description: resource.title,
                      className: "bg-blue-500/10 border-blue-500/20 text-blue-700 dark:text-blue-400",
                    })}
                  >
                    View
                  </AnimatedButton>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No resources found matching your search.</p>
        </div>
      )}
    </div>
  );
}
