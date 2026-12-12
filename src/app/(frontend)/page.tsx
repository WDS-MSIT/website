import { findHomepage } from '@/frontend/data/site'
import { HomeTemplate } from '@/frontend/templates/HomeTemplate'

export default async function HomePage() {
  const { announcements, homepage, programmes, stories } = await findHomepage()

  return (
    <HomeTemplate
      announcements={announcements}
      homepage={homepage}
      programmes={programmes}
      stories={stories}
    />
  )
}
