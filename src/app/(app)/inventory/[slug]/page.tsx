
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Helper to convert slug back to title
function unslugify(slug: string) {
    if (!slug) return '';
    return slug
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

export default function DynamicInventoryPage({ params }: { params: { slug: string } }) {
  const title = unslugify(params.slug);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p>Dynamic content for the {title} inventory category will go here.</p>
      </CardContent>
    </Card>
  );
}
