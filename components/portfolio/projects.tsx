import { ArrowUpRight, FileText } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { assetPath } from "@/lib/utils"

const projects = [
  {
    title: "SolStride",
    description: "Running app that builds loops near your starting point from distance, sun or shade preference, terrain, and a plain-language description of the scenery you want. It combines geographic shadow estimates with street-level image matching to choose between candidate routes.",
    image: "/Images/solstride.jpg",
    link: "https://github.com/jachdevs/solstride",
    isPaper: false,
    technologies: ["Machine Learning", "Natural Language Processing", "Software Development"],
  },
  {
    title: "Family Atlas",
    description: "Rescuing digital archives from unorganized mess, this desktop app transforms family trip images on your desktop into an intuitive, map-integrated gallery. It pairs a multi-class LDA model trained on CV data with optimized geospatial caching.",
    image: "/Images/FamilyAtlas.png",
    link: "https://github.com/jadenchang01/FamilyAtlas",
    isPaper: false,
    technologies: ["Python", "Machine Learning", "Computer Vision"],
  },
  {
    title: "Integrated Artillery Maintenance System",
    description: "Led a four-member team to develop an artillery maintenance-forecast platform predicting quarterly part demand. Placed 1st place out of 144 teams in the Applied Data Science Competition.",
    image: "/Images/k9.jpg",
    link: "https://github.com/jadenchang01/IAMS",
    isPaper: false,
    technologies: ["Data Science", "UI/UX", "React", "Team Project"],
  },
  {
    title: "King of the Pacific (15112 Term Project)",
    description: "Play an online version of Battleship board game with an algorithm of different levels of difficulty.",
    image: "/Images/startbgcopy.jpeg",
    link: "https://github.com/Jaden-5/TermProject",
    isPaper: false,
    technologies: ["Python", "Game Development"],
  },
  {
    title: "Avoid The Rush (Hack 112)",
    description: "Move nearby cars, trucks, and buses to free the red car. Developed in 24 hours with my team for a hackathon.",
    image: "/Images/starterimage copy.jpeg",
    link: "https://github.com/Jaden-5/AvoidTheRush",
    isPaper: false,
    technologies: ["Python", "Hackathon"],
  },
  {
    title: "CedarStone Website Development",
    description: "Contributed to developing the homepage for a start-up business consulting firm using modern web development practices.",
    image: "/Images/cslogo.png",
    link: "https://cedarstone.co.kr",
    isPaper: false,
    technologies: ["Web Development", "UI/UX", "Collaboration"],
  }
]

const papers = [
  {
    title: "Exploring Turing's Argument: Can Machines Think?",
    description: "Evaluates Alan Turing's argument of whether machines can think within the framework of modern artificial intelligence.",
    image: "/Images/ai.jpg",
    link: "https://drive.google.com/file/d/1lOG3m-Is2u0cQTg0OeIVtO7rsXPg2BO9/view?usp=drive_link",
    isPaper: true,
    technologies: ["AI", "Philosophy", "Computer Science"],
  },
  {
    title: "What is the Relationship between Justice and Law?",
    description: "Elucidates the distance between law and justice through looking at historical precedents of Jim Crow laws, court cases, along with contemporary inequity.",
    image: "/Images/law.jpeg",
    link: "https://drive.google.com/file/d/176Ul_WgTL4Qj3BgKZ_MGBxZ1hr-NkKbr/view?usp=drive_link",
    isPaper: true,
    technologies: ["Philosophy", "Law", "Ethics"],
  },
  {
    title: "Energy Poverty and Human Rights: A Candle of Hope for Mankind",
    description: "Addresses the missing link between the international economic gap and deprivation of human rights in impoverished regions via a holistic literature review.",
    image: "/Images/energy.webp",
    link: "https://drive.google.com/file/d/1TI1p1IMShNA5mYAwMobrTpSoQSLzPo9K/view?usp=drive_link",
    isPaper: true,
    technologies: ["Human Rights", "Energy Policy", "Research"],
  },
]

export function Projects() {
  const [featuredProject, ...otherProjects] = projects

  return (
    <section id="projects" className="py-24 scroll-mt-24">
      <h2 className="text-3xl font-semibold tracking-tight text-foreground mb-8">
        PROJECTS
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Most recent project featured */}
        {featuredProject ? (
          <div className="lg:col-span-6">
            <FeaturedProjectCard {...featuredProject} />
          </div>
        ) : null}

        {/* Right: Remaining programming projects */}
        <div className="lg:col-span-6 space-y-4">
          {otherProjects.map((project, index) => (
            <CompactProjectCard key={index} {...project} />
          ))}
        </div>
      </div>

      <div className="mt-16 pt-12 border-t border-border">
        <h3 className="text-xl font-semibold text-foreground mb-8">
          Research Papers
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {papers.map((paper, index) => (
            <PaperCard key={index} {...paper} />
          ))}
        </div>
      </div>
    </section>
  )
}

type ProjectItem = {
  title: string
  description: string
  image: string
  link: string
  isPaper: boolean
  technologies: string[]
}

function FeaturedProjectCard({
  title,
  description,
  image,
  link,
  technologies,
}: ProjectItem) {
  return (
    <Link
      href={link}
      target="_blank"
      className="group block rounded-lg p-4 -m-4 hover:bg-card/50 transition-colors"
    >
      <div className="relative aspect-square w-full rounded-md overflow-hidden border border-border bg-card">
        <Image
          src={assetPath(image)}
          alt={title}
          fill
          unoptimized
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-medium flex items-center gap-2 leading-tight text-foreground group-hover:text-primary transition-colors">
            {title}
            <ArrowUpRight className="h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </h3>
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary shrink-0">
            Most Recent
          </span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        <TechBadges technologies={technologies} />
      </div>
    </Link>
  )
}

function CompactProjectCard({
  title,
  description,
  image,
  link,
  technologies,
}: ProjectItem) {
  return (
    <Link
      href={link}
      target="_blank"
      className="group grid grid-cols-[112px_1fr] sm:grid-cols-[140px_1fr] items-start gap-4 p-3 -mx-3 rounded-lg hover:bg-card/50 transition-colors"
    >
      <div className="relative aspect-[4/3] rounded-md overflow-hidden border border-border bg-card">
        <Image
          src={assetPath(image)}
          alt={title}
          fill
          unoptimized
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="space-y-2">
        <h3 className="font-medium flex items-center gap-1.5 leading-tight text-foreground group-hover:text-primary transition-colors">
          {title}
          <ArrowUpRight className="h-3.5 w-3.5 flex-shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        <TechBadges technologies={technologies} compact />
      </div>
    </Link>
  )
}

function PaperCard({
  title,
  description,
  image,
  link,
  isPaper,
  technologies,
}: ProjectItem) {
  return (
    <Link
      href={link}
      target="_blank"
      className="group flex flex-col p-4 -m-2 rounded-lg hover:bg-card/50 transition-colors"
    >
      <div className="relative aspect-[16/10] w-full rounded-md overflow-hidden border border-border bg-card mb-4">
        <Image
          src={assetPath(image)}
          alt={title}
          fill
          unoptimized
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="space-y-2.5 flex-1 flex flex-col">
        <h4 className="font-medium flex items-start gap-2 leading-snug text-foreground group-hover:text-primary transition-colors">
          {isPaper ? <FileText className="h-4 w-4 mt-0.5 flex-shrink-0" /> : null}
          <span>{title}</span>
          <ArrowUpRight className="h-3.5 w-3.5 mt-1 flex-shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </h4>
        <p className="text-sm text-muted-foreground leading-relaxed flex-1">{description}</p>
        <TechBadges technologies={technologies} compact />
      </div>
    </Link>
  )
}

function TechBadges({
  technologies,
  compact = false,
}: {
  technologies: string[]
  compact?: boolean
}) {
  return (
    <ul className={`flex flex-wrap pt-1 ${compact ? "gap-1.5" : "gap-2"}`}>
      {technologies.map((tech) => (
        <li
          key={tech}
          className={`rounded-full bg-primary/10 text-xs font-medium text-primary ${compact ? "px-2.5 py-0.5" : "px-3 py-1"
            }`}
        >
          {tech}
        </li>
      ))}
    </ul>
  )
}
