import { technologies } from '@/consts'
import type { Technology } from '@/types'
import { cn } from '@/lib/utils'
import {
  AppWindow,
  BarChart3,
  Cloud,
  Database,
  GitBranch,
  ShieldCheck,
  Sparkles,
  TestTube,
  Webhook,
  Workflow,
} from 'lucide-react'
import type { IconType } from 'react-icons'
import { FiCode } from 'react-icons/fi'
import {
  SiAmazonwebservices,
  SiApachekafka,
  SiApachemaven,
  SiApachespark,
  SiAstro,
  SiConfluence,
  SiCss3,
  SiDatabricks,
  SiDocker,
  SiDuckdb,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGradle,
  SiHibernate,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiJunit5,
  SiJupyter,
  SiLangchain,
  SiLinux,
  SiMake,
  SiMinio,
  SiMongodb,
  SiMysql,
  SiN8N,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiOpenai,
  SiOpenjdk,
  SiOracle,
  SiPandas,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiSelenium,
  SiSnowflake,
  SiSonarqube,
  SiSpringboot,
  SiSymfony,
  SiTableau,
  SiTailwindcss,
  SiTensorflow,
  SiThymeleaf,
  SiTypescript,
  SiVercel,
  SiWordpress,
} from 'react-icons/si'

type IconComponent = IconType | React.ComponentType<{ className?: string }>

/** logo key → icon component. Keys live in `consts.ts`. */
const ICONS: Record<string, IconComponent> = {
  'si:python': SiPython,
  'si:javascript': SiJavascript,
  'si:typescript': SiTypescript,
  'si:openjdk': SiOpenjdk,
  'si:php': SiPhp,
  'si:html5': SiHtml5,
  'si:css3': SiCss3,
  'si:tensorflow': SiTensorflow,
  'si:pytorch': SiPytorch,
  'si:scikitlearn': SiScikitlearn,
  'si:pandas': SiPandas,
  'si:numpy': SiNumpy,
  'si:openai': SiOpenai,
  'si:langchain': SiLangchain,
  'si:jupyter': SiJupyter,
  'si:react': SiReact,
  'si:astro': SiAstro,
  'si:tailwindcss': SiTailwindcss,
  'si:nodejs': SiNodedotjs,
  'si:springboot': SiSpringboot,
  'si:wordpress': SiWordpress,
  'si:n8n': SiN8N,
  'si:make': SiMake,
  'si:selenium': SiSelenium,
  'si:mysql': SiMysql,
  'si:postgresql': SiPostgresql,
  'si:mongodb': SiMongodb,
  'si:git': SiGit,
  'si:github': SiGithub,
  'si:docker': SiDocker,
  'si:postman': SiPostman,
  'si:jira': SiJira,
  'si:linux': SiLinux,
  'si:oracle': SiOracle,
  'si:hibernate': SiHibernate,
  'si:apachemaven': SiApachemaven,
  'si:gradle': SiGradle,
  'si:symfony': SiSymfony,
  'si:thymeleaf': SiThymeleaf,
  'si:nextdotjs': SiNextdotjs,
  'si:prisma': SiPrisma,
  'si:tableau': SiTableau,
  'si:databricks': SiDatabricks,
  'si:apachespark': SiApachespark,
  'si:snowflake': SiSnowflake,
  'si:duckdb': SiDuckdb,
  'si:apachekafka': SiApachekafka,
  'si:minio': SiMinio,
  'si:amazonwebservices': SiAmazonwebservices,
  'si:vercel': SiVercel,
  'si:junit5': SiJunit5,
  'si:githubactions': SiGithubactions,
  'si:sonarqube': SiSonarqube,
  'si:confluence': SiConfluence,
  'lucide:database': Database,
  'lucide:shield-check': ShieldCheck,
  'lucide:cloud': Cloud,
  'lucide:sparkles': Sparkles,
  'lucide:test-tube': TestTube,
  'lucide:git-branch': GitBranch,
  'lucide:app-window': AppWindow,
  'lucide:workflow': Workflow,
  'lucide:bar-chart-3': BarChart3,
  'lucide:webhook': Webhook,
}

/** Brand tint revealed on hover — the badges are monochrome at rest. */
const TINTS: Record<string, string> = {
  Python: '#3776AB',
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  Java: '#EA2D2E',
  SQL: '#00758F',
  PHP: '#777BB4',
  HTML: '#E34F26',
  CSS: '#1572B6',
  TensorFlow: '#FF6F00',
  PyTorch: '#EE4C2C',
  'Scikit-learn': '#F7931E',
  Pandas: '#907FBF',
  NumPy: '#4DABCF',
  'OpenAI API': '#10A37F',
  LangChain: '#1C3C3C',
  Jupyter: '#F37626',
  React: '#61DAFB',
  Astro: '#FF5D01',
  'Tailwind CSS': '#38BDF8',
  'Node.js': '#5FA04E',
  'Spring Boot': '#6DB33F',
  JavaFX: '#E76F00',
  WordPress: '#21759B',
  n8n: '#EA4B71',
  Make: '#6D00CC',
  'Power Automate': '#0066FF',
  'Power BI': '#F2C811',
  Selenium: '#43B02A',
  'REST APIs': '#8A63D2',
  MySQL: '#4479A1',
  PostgreSQL: '#4169E1',
  MongoDB: '#47A248',
  Git: '#F05032',
  GitHub: '#8B949E',
  Docker: '#2496ED',
  Postman: '#FF6C37',
  Jira: '#0052CC',
  Linux: '#FCC624',
  Oracle: '#F80000',
  'PL/SQL': '#F80000',
  'Spring Security': '#6DB33F',
  Hibernate: '#59666C',
  Maven: '#C71A36',
  Gradle: '#02303A',
  Symfony: '#000000',
  Thymeleaf: '#005F0F',
  'Next.js': '#000000',
  Prisma: '#2D3748',
  Tableau: '#E97627',
  Databricks: '#FF3621',
  PySpark: '#E25A1C',
  Snowflake: '#29B5E8',
  DuckDB: '#FFF000',
  'API Claude': '#D97757',
  'Apache Kafka': '#231F20',
  MinIO: '#C72E49',
  'Pentaho PDI': '#CC0000',
  AWS: '#FF9900',
  Azure: '#0078D4',
  Vercel: '#000000',
  JUnit: '#25A162',
  Playwright: '#2EAD33',
  'GitHub Actions': '#2088FF',
  SonarQube: '#4E9BCD',
  Confluence: '#172B4D',
  'UML / Merise': '#8A63D2',
  'API REST': '#8A63D2',
}

function Badge({ tech }: { tech: Technology }) {
  const Icon = ICONS[tech.logo] ?? FiCode
  const tint = TINTS[tech.text] ?? 'var(--primary)'

  return (
    <li
      style={{ '--tint': tint } as React.CSSProperties}
      className={cn(
        'group border-border bg-card/50 mx-2 flex shrink-0 items-center gap-3 rounded-full border px-5 py-3 backdrop-blur-sm',
        'transition-all duration-500 hover:-translate-y-1 hover:border-[color-mix(in_oklab,var(--tint)_55%,transparent)]',
      )}
    >
      <Icon className="text-muted-foreground size-5 transition-colors duration-500 group-hover:text-[var(--tint)]" />
      <span className="text-foreground/80 group-hover:text-foreground text-sm font-medium whitespace-nowrap transition-colors duration-500">
        {tech.text}
      </span>
    </li>
  )
}

function Row({
  items,
  duration,
  reverse,
}: {
  items: Technology[]
  duration: number
  reverse?: boolean
}) {
  // The track is two identical halves and slides by exactly -50%, so the loop
  // is seamless. Short rows are padded first, otherwise a gap appears on wide
  // screens before the second half arrives.
  const half: Technology[] = []
  while (half.length < 14 && items.length > 0) half.push(...items)

  return (
    <div className="marquee-track relative flex overflow-hidden py-2">
      <ul
        className="animate-marquee flex w-max"
        style={
          {
            '--marquee-duration': `${duration}s`,
            animationDirection: reverse ? 'reverse' : 'normal',
          } as React.CSSProperties
        }
      >
        {[...half, ...half].map((tech, index) => (
          <Badge key={`${tech.text}-${index}`} tech={tech} />
        ))}
      </ul>
    </div>
  )
}

/**
 * Three counter-scrolling rows of the stack. Pure CSS animation so it stays
 * smooth, pauses on hover, and stops entirely under reduced motion.
 */
export default function Skills() {
  // Round-robin so every group lands in a row, however many groups there are.
  const groups = Object.values(technologies)
  const rows: Technology[][] = [[], [], []]
  groups.forEach((group, index) => rows[index % 3].push(...group))

  return (
    <div
      className="relative"
      style={{
        maskImage:
          'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
        WebkitMaskImage:
          'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
      }}
    >
      <Row items={rows[0]} duration={52} />
      <Row items={rows[1]} duration={64} reverse />
      <Row items={rows[2]} duration={58} />
    </div>
  )
}
