import { deletePlan, savePlan } from '@/app/actions/admin'
import { ConfirmSubmit } from '@/components/admin/confirm-submit'
import type { AdminPlan } from '@/lib/queries'

const inputClass =
  'w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none transition focus:border-accent'
const labelClass = 'text-xs font-semibold text-muted'

export function PlanForm({ productId, plan }: { productId: number; plan?: AdminPlan }) {
  return (
    <form
      action={savePlan}
      className={`flex flex-col gap-4 rounded-2xl border p-4 sm:p-5 ${
        plan ? 'border-line bg-surface' : 'border-accent/50 bg-accent/5'
      }`}
    >
      <input type="hidden" name="productId" value={productId} />
      {plan && <input type="hidden" name="id" value={plan.id} />}

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`label-${plan?.id ?? 'new'}`} className={labelClass}>
          عنوان پلن
        </label>
        <input
          id={`label-${plan?.id ?? 'new'}`}
          name="label"
          required
          maxLength={240}
          defaultValue={plan?.label}
          placeholder="مثلاً یک ماهه / تحویل آنی"
          className={inputClass}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`price-${plan?.id ?? 'new'}`} className={labelClass}>
            قیمت (تومان)
          </label>
          <input
            id={`price-${plan?.id ?? 'new'}`}
            name="price"
            required
            inputMode="numeric"
            dir="ltr"
            defaultValue={plan?.price}
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={`oldPrice-${plan?.id ?? 'new'}`} className={labelClass}>
            قیمت قبل از تخفیف (اختیاری)
          </label>
          <input
            id={`oldPrice-${plan?.id ?? 'new'}`}
            name="oldPrice"
            inputMode="numeric"
            dir="ltr"
            defaultValue={plan?.old_price ?? ''}
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={`note-${plan?.id ?? 'new'}`} className={labelClass}>
            توضیح کوتاه پلن (اختیاری)
          </label>
          <input
            id={`note-${plan?.id ?? 'new'}`}
            name="note"
            maxLength={240}
            defaultValue={plan?.note}
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={`sortOrder-plan-${plan?.id ?? 'new'}`} className={labelClass}>
            ترتیب نمایش
          </label>
          <input
            id={`sortOrder-plan-${plan?.id ?? 'new'}`}
            name="sortOrder"
            inputMode="numeric"
            dir="ltr"
            defaultValue={plan?.sort_order ?? 0}
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="active"
            defaultChecked={plan?.active ?? true}
            className="size-4 accent-[var(--accent)]"
          />
          پلن فعال است
        </label>

        <div className="flex items-center gap-2">
          {plan && (
            <ConfirmSubmit
              formAction={deletePlan}
              message={`پلن «${plan.label}» برای همیشه حذف شود؟`}
              className="rounded-xl border border-line px-4 py-2.5 text-xs font-semibold text-muted transition hover:border-danger hover:text-danger"
            >
              حذف پلن
            </ConfirmSubmit>
          )}
          <button
            type="submit"
            className="rounded-xl bg-brand px-5 py-2.5 text-xs font-extrabold text-brand-ink transition hover:opacity-90"
          >
            {plan ? 'ذخیره پلن' : 'افزودن پلن'}
          </button>
        </div>
      </div>
    </form>
  )
}
