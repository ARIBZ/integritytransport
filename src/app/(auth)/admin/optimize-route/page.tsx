import { OptimizeRouteForm } from './optimize-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function OptimizeRoutePage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Route Optimizer</CardTitle>
        <CardDescription>
          Enter at least two delivery addresses in Lagos to find the most
          efficient route. The AI considers current traffic patterns and time of
          day.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <OptimizeRouteForm />
      </CardContent>
    </Card>
  );
}
