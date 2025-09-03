import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, BrainCircuit, Network, Rocket, Telescope, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'Automated Image Analysis',
    description:
      'AI algorithms learn to automatically identify and classify subtle patterns associated with diseases from ophthalmic images, allowing for rapid and objective analysis that can catch early signs of disease.',
  },
  {
    icon: <Rocket className="h-8 w-8 text-primary" />,
    title: 'Speed and Scalability',
    description:
      'AI can process thousands of images in a fraction of the time it would take a human specialist, making it ideal for large-scale screening programs and efficient triage of urgent cases.',
  },
  {
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    title: 'Enhanced Diagnostic Accuracy',
    description:
      'By analyzing large datasets, AI systems can achieve diagnostic accuracy comparable to human experts, reducing subjective error and ensuring a more standardized diagnostic process.',
  },
  {
    icon: <Network className="h-8 w-8 text-primary" />,
    title: 'Tele-ophthalmology and Accessibility',
    description:
      'AI enables remote diagnosis by analyzing images from local clinics, bridging the healthcare gap for underserved and rural populations by connecting them with expert review.',
  },
  {
    icon: <Telescope className="h-8 w-8 text-primary" />,
    title: 'Predictive and Prognostic Capabilities',
    description:
      'Beyond diagnosis, some AI models can predict disease progression, allowing doctors to create personalized treatment plans and proactive strategies to prevent vision loss.',
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-primary" />,
    title: 'Continuous Advancements',
    description:
      'The field of AI is constantly evolving. Models are continuously updated with new data and algorithms, improving their accuracy and expanding their capabilities to diagnose a wider range of conditions.',
  },
];

export function FeaturesSection() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Key Features of AI Diagnosis
        </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          AI systems for eye disease diagnosis are built on deep learning models,
          especially convolutional neural networks (CNNs), which excel at interpreting medical images.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-4">
              {feature.icon}
              <CardTitle className="text-xl">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
