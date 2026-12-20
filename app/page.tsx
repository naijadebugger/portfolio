import { About } from '@/components/about'
import { Contact, SiteFooter } from '@/components/contact'
import { Hero } from '@/components/hero'
import { Section } from '@/components/section'
import { SiteHeader } from '@/components/site-header'
import { Skills } from '@/components/skills'
import { Timeline } from '@/components/timeline'
import { Work } from '@/components/work'
import { Certificates } from '@/components/certificates'
import { community, experience, leadership } from '@/lib/content'

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <Hero />
        <About />
        <Work />

        <Section
          id="experience"
          label="experience"
          title="Experience, training & education"
          intro="Professional experience, technical training and academic background."
        >
          <Timeline entries={experience} />
        </Section>

        <Section
          id="leadership"
          label="leadership"
          title={
            <>
              Leadership <em className="text-muted-foreground">& initiatives</em>
            </>
          }
          intro="Roles and initiatives where I contribute to technical learning and student development."
        >
          <Timeline entries={leadership} />
        </Section>

        <Section
          id="community"
          label="community"
          title={
            <>
              Community <em className="text-muted-foreground">& involvement</em>
            </>
          }
          intro="Fellowships, developer communities and programmes I've participated in."
        >
          <Timeline entries={community} />
        </Section>

        <Skills />

        <Section
          id="certifications"
          label="credentials"
          title={
            <>
              Certifications <em className="text-muted-foreground">& recognition</em>
            </>
          }
          intro="Certificates, training and recognition from my learning journey."
        >
          <Certificates />
        </Section>

        <Contact />
      </main>

      <SiteFooter />
    </>
  )
}