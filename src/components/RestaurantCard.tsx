import Image from "next/image";
import type { Restaurant } from "@/types/restaurant";

type RestaurantCardProps = {
  restaurant: Restaurant;
};

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <article className="grid h-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft md:grid-cols-[0.95fr_1.15fr]">
      <div className="relative min-h-64 md:min-h-full">
        <Image
          src={restaurant.photo}
          alt={`${restaurant.name} restaurant photo`}
          fill
          sizes="(max-width: 768px) 100vw, 42vw"
          className="object-cover"
        />
        <div className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-xs font-bold text-leaf-700 shadow">
          Lower Risk Match
        </div>
      </div>

      <div className="flex flex-col gap-5 p-5 sm:p-7">
        <div>
          <h3 className="mt-1 text-2xl font-bold text-slate-950">{restaurant.name}</h3>
          <p className="mt-2 text-sm font-semibold text-leaf-700">
            {restaurant.menus.length} recommended menu items
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-500">Recommended Menus</h4>
          <div className="mt-3 space-y-3">
            {restaurant.menus.map((item) => (
              <div key={item.id} className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-bold text-slate-950">{item.name}</p>
                  {item.needsConfirmation ? (
                    <span className="rounded-full bg-peach-100 px-2.5 py-1 text-xs font-bold text-orange-800">
                      Needs Confirmation
                    </span>
                  ) : null}
                </div>
                {item.description ? <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p> : null}
                {item.confirmationQuestion ? (
                  <p className="mt-2 text-sm font-semibold leading-6 text-orange-800">{item.confirmationQuestion}</p>
                ) : null}
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.allergens.length > 0 ? (
                    item.allergens.map((allergen) => (
                      <span key={allergen} className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-slate-600">
                        {allergen}
                      </span>
                    ))
                  ) : (
                    <span className="rounded-full bg-leaf-100 px-2.5 py-1 text-xs font-semibold text-leaf-700">
                      No listed allergens
                    </span>
                  )}
                </div>
                {item.note ? <p className="mt-3 text-xs leading-5 text-slate-500">{item.note}</p> : null}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-auto rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm font-medium leading-6 text-amber-900">
          Safety disclaimer: recommendations are based on the converted allergy database. Ingredient changes,
          substitutions, and cross-contact are still possible. Confirm directly with restaurant staff before ordering.
        </div>
      </div>
    </article>
  );
}
