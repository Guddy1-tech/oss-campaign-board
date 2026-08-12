import CampaignCard from "../../components/campaign/CampaignCard"
import { campaigns } from "../../data/campaigns"

function Explore() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <section className="mb-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-slate-400">
            Open Source Campaigns
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            Find your next contribution
          </h1>

          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-400">
            Discover open-source projects, find issues that match your skills,
            and start contributing to projects that matter.
          </p>
        </section>

        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-white">
              Featured Campaigns
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Explore projects looking for contributors.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {campaigns.map((campaign) => (
              <CampaignCard
                key={campaign.id}
                campaign={campaign}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default Explore