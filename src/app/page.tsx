import {
  BudgetModal,
  ListingOverview,
  SalesOverview,
  Showcase,
  UserOverview,
} from "@/components/dashboard";

export default function Home() {
  return (
    <main className="max-w-[var(--max-w-default)]  mx-auto pt-5 pb-10 xl:px-0 px-3">
      {/* user */}
      <p className="text-xl font-semibold">Welcome, Ahmed</p>

      <div className="mt-5 gap-5 grid xl:grid-cols-[1fr_auto] grid-cols-1">
        {/* Sales Overview */}
        <SalesOverview />

        <div className="xl:w-[25.45rem]  w-full  flex xl:flex-col sm:flex-row flex-col gap-5">
          <ListingOverview />
          <UserOverview />
        </div>
      </div>
      <div className="mt-5">
        <Showcase />
      </div>

      {/* Modals */}
      <BudgetModal />
    </main>
  );
}
