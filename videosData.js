// backend/videosData.js

// This is your "database" of videos around Broadcast2World services.
// You can expand/edit as needed.
const videos = [
  {
    id: 1,
    title: "Animated Explainer Video for B2B SaaS",
    description:
      "Explainer video showing how a B2B SaaS product solves complex workflow problems.",
    serviceType: "Explainer Video",
    industry: "B2B SaaS",
    goal: "Product Education",
    style: "2D Animation",
    duration: "60-90 sec",
    url: "https://b2w.tv/example-explainer-b2b-saas",
    thumbnail:
      "https://dummyimage.com/400x225/cccccc/000000&text=B2B+SaaS+Explainer",
    tags: [
      "explainer",
      "b2b",
      "saas",
      "product demo",
      "education",
      "animated video"
    ]
  },
  {
    id: 2,
    title: "Product Demo Animation for Mobile App",
    description:
      "Short demo video highlighting core features of a mobile product for end users.",
    serviceType: "Product Demo",
    industry: "Mobile App",
    goal: "Feature Walkthrough",
    style: "Motion Graphics",
    duration: "30-60 sec",
    url: "https://b2w.tv/example-product-demo-app",
    thumbnail:
      "https://dummyimage.com/400x225/aaaaaa/000000&text=Product+Demo",
    tags: [
      "demo",
      "mobile app",
      "ui walkthrough",
      "motion graphics",
      "product launch"
    ]
  },
  {
    id: 3,
    title: "Brand Story Video for Tech Startup",
    description:
      "Story-driven brand film focusing on mission, vision, and people.",
    serviceType: "Brand Video",
    industry: "Tech Startup",
    goal: "Brand Awareness",
    style: "Mixed Live Action + Animation",
    duration: "90-120 sec",
    url: "https://b2w.tv/example-brand-story",
    thumbnail:
      "https://dummyimage.com/400x225/999999/000000&text=Brand+Story",
    tags: [
      "brand",
      "story",
      "awareness",
      "startup",
      "employer branding"
    ]
  },
  {
    id: 4,
    title: "Internal Training Video for HR Compliance",
    description:
      "Animated training video explaining HR compliance and company policies.",
    serviceType: "Training Video",
    industry: "HR / Corporate",
    goal: "Internal Training",
    style: "2D Animation",
    duration: "3-5 min",
    url: "https://b2w.tv/example-training-hr",
    thumbnail:
      "https://dummyimage.com/400x225/bbbbbb/000000&text=Training+Video",
    tags: [
      "training",
      "hr",
      "compliance",
      "internal communication"
    ]
  },
  {
    id: 5,
    title: "Customer Testimonial Video for Enterprise Software",
    description:
      "Animated + interview style testimonial showcasing customer success story.",
    serviceType: "Testimonial Video",
    industry: "Enterprise Software",
    goal: "Social Proof",
    style: "Hybrid",
    duration: "60-90 sec",
    url: "https://b2w.tv/example-testimonial",
    thumbnail:
      "https://dummyimage.com/400x225/777777/ffffff&text=Testimonial",
    tags: [
      "testimonial",
      "case study",
      "enterprise",
      "customer story",
      "social proof"
    ]
  }
];

module.exports = videos;
