import { useSelector } from 'react-redux'
import { ROUTES } from '@/shared/constants/routes'
import { PLANS } from '@/shared/constants/plans'
import PlanTile from '@/shared/components/billing/PlanTile'
import SaleNotice from '@/shared/components/billing/SaleNotice'
import useSale from '@/shared/utils/useSale'

// Same two plans and sale prices as the Account page (shared PlanTile + useSale).
// Signed-out visitors go to sign-up (which starts the free trial); people who
// are already signed in go to their account, where they can subscribe.
export default function PricingSection() {
  const user = useSelector((s) => s.auth.user)
  const { onSale, sale, saleFor } = useSale()
  const href = user ? ROUTES.ACCOUNT : ROUTES.SIGNUP
  const cta = user ? 'Choose a plan' : 'Start your free trial'

  return (
    <section id="pricing" className="max-w-3xl w-full pb-28">
      <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-center">
        Pricing
      </h2>
      <p className="text-base-content/70 text-center mt-3 mb-10">
        Try everything free first, with no card needed. Pick a plan when you are
        ready.
      </p>

      {onSale && <SaleNotice sale={sale} className="mb-6" />}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PLANS.map((plan) => (
          <PlanTile key={plan.id} plan={plan} sale={saleFor(plan)}>
            <a
              href={href}
              className={`btn mt-4 w-full rounded-full ${
                plan.highlight ? 'btn-primary' : 'btn-outline'
              }`}
            >
              {cta}
            </a>
          </PlanTile>
        ))}
      </div>

      <p className="text-xs text-base-content/60 text-center mt-4">
        Secure payment is handled by Stripe. Cancel anytime.
      </p>
    </section>
  )
}
