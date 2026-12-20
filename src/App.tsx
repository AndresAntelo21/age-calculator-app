import AgeCalculator from "@/features/age-calculator/components/AgeCalculator";

export default function App() {
  return (
    <div className="bg-grey-100 text-grey-900 tablet:items-center tablet:px-500 tablet:pt-[57px] tablet:pb-[23px] grid min-h-svh items-start justify-items-center px-200 pt-[min(11svh,88px)] pb-400 font-bold">
      <main className="tablet:rounded-br-[200px] tablet:p-700 @container w-full max-w-[840px] min-w-0 rounded-[24px] rounded-br-[100px] bg-white px-[min(6.4vw,24px)] py-600">
        <h1 className="sr-only">Age calculator</h1>
        <AgeCalculator />
      </main>
    </div>
  );
}
