import Image from "next/image"
import { assetPath } from "@/lib/utils"

export function About() {
  return (
    <section id="about" className="py-24 scroll-mt-24">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-8 flex items-center gap-4 lg:hidden">
        <span className="h-px w-8 bg-muted-foreground" />
        About
      </h2>

      <div className="flex flex-col md:flex-row items-start gap-8 mb-8">
        <div className="shrink-0">
          <div className="relative w-32 h-32 md:w-48 md:h-48 overflow-hidden rounded-md border border-border bg-card">
            <Image
              src={assetPath("/Images/Halla.JPG")}
              alt="Jaden Chang"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <h3 className="text-xl font-semibold text-foreground">Hello, I&apos;m Jaden!</h3>
          <p>
            I like finding connections between different fields. That curiosity drew me to data science, where I combine statistics and software to uncover patterns and valuable insights from a vast pool of data.
          </p>
        </div>
      </div>

      <div className="space-y-4 text-muted-foreground leading-relaxed flex flex-col">
        <p>
          I built this site to share the parts of my story that rarely fit on a rigid framework of résumé or CV. Here you will find the questions that sparked my projects, how one interest led me to another, and a glimpse of who I am off campus and out on the trail.
        </p>
      </div>

      <div className="mt-12">
        <h4 className="font-medium text-foreground mb-6">Skills & Interests</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <SkillCategory
            title="Programming"
            skills={["Python", "C", "R", "SML", "SQL"]}
          />
          <SkillCategory
            title="Web Development"
            skills={["HTML/CSS", "TypeScript", "JavaScript", "React"]}
          />
          <SkillCategory
            title="Interests"
            skills={["Data Science", "Machine Learning & AI", "Sustainable Energy", "Public Policy", "Actuarial Science"]}
          />
          <SkillCategory
            title="Tools"
            skills={["Excel", "GitHub", "VS Code", "Jupyter Notebook", "Pycharm", "Google Cloud"]}
          />
        </div>
      </div>
    </section>
  )
}

function SkillCategory({ title, skills }: { title: string, skills: string[] }) {
  return (
    <div className="space-y-3">
      <h5 className="text-sm font-medium text-foreground/80">{title}</h5>
      <div className="flex flex-wrap gap-2">
        {skills.map(skill => (
          <span key={skill} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}
