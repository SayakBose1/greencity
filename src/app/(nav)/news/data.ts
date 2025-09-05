type Article = {
  id: number
  title: string
  description: string
  link: string
  image_url?: string
  pubDate?: string
}

export type { Article }

export const mockArticles: Article[] = [
  {
    id: 1,
    title: "Global Temperature Records Shattered: What It Means for Future Climates",
    description:
      "An in-depth analysis of the latest global temperature data, highlighting the implications for extreme weather events and long-term climate predictions.",
    link: "https://example.com/climate-records-shattered-2025",
    image_url:
      "https://images.unsplash.com/photo-1461880234904-751a2f54f1c7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    pubDate: "2025-07-20T10:00:00Z",
  },
  {
    id: 2,
    title: "The Silent Crisis: Microplastic Pollution in Our Oceans and Its Impact",
    description:
      "Investigating the pervasive issue of microplastic contamination in marine environments and the urgent need for global policy changes.",
    link: "https://example.com/microplastic-ocean-crisis",
    image_url:
      "https://plus.unsplash.com/premium_photo-1663099654523-d3862b7742cd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    pubDate: "2025-07-15T09:15:00Z",
  },
  {
    id: 3,
    title: "Net-Zero Emissions by 2050: Challenges and Opportunities for Developing Nations",
    description:
      "Examining the complex path for developing countries to achieve net-zero emissions while fostering economic growth and social equity.",
    link: "https://example.com/net-zero-developing-nations",
    image_url:
      "https://plus.unsplash.com/premium_photo-1733306416524-051af34aa7bd?q=80&w=1075&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    pubDate: "2025-07-12T11:45:00Z",
  },
  {
    id: 4,
    title: "Urban Farming Revolution: How Cities Are Growing Their Own Food Sustainably",
    description:
      "A look into the rise of urban agriculture initiatives around the world, transforming rooftops and vacant lots into productive green spaces.",
    link: "https://example.com/urban-farming-revolution",
    image_url:
      "https://plus.unsplash.com/premium_photo-1669122408660-b5f970994cfc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    pubDate: "2025-07-10T16:00:00Z",
  },
  {
    id: 5,
    title: "Protecting Biodiversity Hotspots: A Race Against Time for Endangered Species",
    description:
      "Highlighting critical biodiversity hotspots and the conservation efforts underway to protect rapidly declining plant and animal species.",
    link: "https://example.com/biodiversity-hotspots-conservation",
    image_url:
      "https://images.unsplash.com/photo-1641941672934-9e33a79ec482?q=80&w=1208&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    pubDate: "2025-07-08T08:00:00Z",
  },
  {
    id: 6,
    title: "The Future of Electric Vehicles: Beyond Cars, Towards Sustainable Transportation",
    description:
      "Exploring advancements in electric vehicle technology, public charging infrastructure, and their role in creating cleaner urban environments.",
    link: "https://example.com/ev-future-transportation",
    image_url:
      "https://plus.unsplash.com/premium_photo-1723701828257-9e099cd403e3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    pubDate: "2025-07-05T13:00:00Z",
  },
  {
    id: 7,
    title: "Combating Deforestation: Satellite Monitoring and Community-Led Reforestation",
    description:
      "How cutting-edge satellite technology and local community involvement are making strides in halting deforestation and restoring vital forest ecosystems.",
    link: "https://example.com/deforestation-reforestation",
    image_url:
      "https://images.unsplash.com/photo-1724149715970-666e2264759b?q=80&w=885&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    pubDate: "2025-07-03T09:45:00Z",
  },
  {
    id: 8,
    title: "Water Scarcity Solutions: Desalination, Rainwater Harvesting, and Conservation",
    description:
      "An overview of diverse strategies being implemented globally to address the growing challenge of fresh water scarcity.",
    link: "https://example.com/water-scarcity-solutions",
    image_url:
      "https://plus.unsplash.com/premium_photo-1675624629079-e4bc75b079ac?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    pubDate: "2025-06-30T10:30:00Z",
  },
  {
    id: 9,
    title: "Green Building Standards: Designing for Efficiency and Environmental Impact",
    description:
      "Delving into the principles of green architecture and the increasing adoption of sustainable building materials and energy-efficient designs.",
    link: "https://example.com/green-building-standards",
    image_url:
      "https://images.unsplash.com/photo-1688981783835-67308623dccb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    pubDate: "2025-06-27T15:00:00Z",
  },
  {
    id: 10,
    title: "Climate Migration: Understanding the Human Face of Environmental Change",
    description:
      "Examining the complex issue of climate-induced migration, its humanitarian implications, and global policy responses.",
    link: "https://example.com/climate-migration-human-face",
    image_url:
      "https://images.unsplash.com/photo-1727698947486-cb7689643460?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    pubDate: "2025-06-25T11:00:00Z",
  },
  {
    id: 11,
    title: "Smart Grids and Renewable Energy Integration: Powering the Green City",
    description:
      "How intelligent energy grids are enabling the seamless integration of solar, wind, and other renewable energy sources into urban power systems.",
    link: "https://example.com/smart-grids-renewable-energy",
    image_url:
      "https://images.unsplash.com/photo-1454779132693-e5cd0a216ed3?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    pubDate: "2025-06-22T14:00:00Z",
  },
  {
    id: 12,
    title: "The Health Benefits of Urban Green Spaces: Beyond Aesthetics",
    description:
      "Research reveals the significant positive impacts of parks, gardens, and urban forests on public health and well-being in dense cities.",
    link: "https://example.com/urban-green-spaces-health",
    image_url:
      "https://plus.unsplash.com/premium_photo-1663948061962-9aab00f36681?q=80&w=1075&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    pubDate: "2025-06-20T09:00:00Z",
  },
]
