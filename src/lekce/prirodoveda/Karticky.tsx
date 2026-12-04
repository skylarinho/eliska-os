import { useMemo, useRef, useState, type FC } from 'react'
import { RotateCcw, X } from 'lucide-react'
import { Button } from '@/components/arc/button/button'
import { Progress } from '@/components/arc/progress/progress'
import { michej } from '../../lib/michej'
import { cz, pocet } from '../../lib/typo'
import { Lekce } from '../Lekce'
import { Vyber } from '../mechaniky/Vyber'
import { KARTICKY, type Karticka } from './balicky'

/** „Správně je savec“; u delší odpovědi „Správně: Aby přilákaly opylovače“. */
const nadpisChyby = (s: string) => (s.includes(' ') && !/^V /.test(s) ? `Správně: ${s}` : `Správně je ${s.charAt(0).toLowerCase()}${s.slice(1)}`)

/** Jedna otáčecí kartička: vpředu pojem, vzadu vysvětlení. */
const OtaceciKarta: FC<{ karta: Karticka; otocena: boolean; onOtoc: () => void }> = ({ karta, otocena, onOtoc }) => (
  <button
    type="button"
    onClick={onOtoc}
    aria-label={otocena ? undefined : `${karta.pojem}. Ťukni a otoč kartičku.`}
    className="karta-otoc block w-full text-left"
    data-otocena={otocena || undefined}
  >
    <span className="karta-otoc__vnitrek">
      <span className="karta-otoc__strana grid place-items-center text-center" aria-hidden={otocena}>
        <span className="text-[30px] leading-tight font-bold text-balance">{cz(karta.pojem)}</span>
        <span className="absolute bottom-4 inline-flex items-center gap-1.5 text-[15px] text-inkoust-2">
          <RotateCcw className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          Ťukni a otoč
        </span>
      </span>
      <span className="karta-otoc__strana karta-otoc__zadni flex flex-col justify-center" aria-hidden={!otocena}>
        <span className="mb-2 text-[17px] font-semibold text-inkoust-2">{cz(karta.pojem)}</span>
        <span className="text-[20px] leading-[1.5] text-pretty">{cz(karta.vysvetleni)}</span>
        {karta.priklad && <span className="mt-3 text-[17px] leading-[1.5] text-inkoust-2 text-pretty">{cz(karta.priklad)}</span>}
      </span>
    </span>
  </button>
)

/** Balíček kartiček. „Ještě ne“ vrátí kartičku na konec, hotovo je, když umí všechny. */
const Balicek: FC<{ karticky: Karticka[]; onHotovo: () => void; onZavrit: () => void }> = ({ karticky, onHotovo, onZavrit }) => {
  const [fronta, setFronta] = useState(karticky)
  const [otocena, setOtocena] = useState(false)
  const kartaRef = useRef<HTMLDivElement>(null)
  const umim = karticky.length - fronta.length
  const karta = fronta[0]

  const dalsi = (umi: boolean) => {
    setFronta(([prvni, ...zbytek]) => (umi ? zbytek : [...zbytek, prvni]))
    setOtocena(false)
    // Fokus zpět na kartičku, ať se dá pokračovat klávesnicí.
    requestAnimationFrame(() => kartaRef.current?.querySelector('button')?.focus())
  }

  return (
    <div className="pr-5 pt-12 pb-20 min-[700px]:pr-12 min-[700px]:pt-10">
      <div className="mb-9 flex items-center gap-3.5">
        <button
          type="button"
          onClick={onZavrit}
          aria-label="Ukončit lekci"
          className="grid h-12 w-12 flex-none place-items-center rounded-full border-2 border-inkoust-3 bg-papir"
        >
          <X className="h-[18px] w-[18px]" strokeWidth={2.6} aria-hidden="true" />
        </button>
        <Progress
          className="flex-1"
          aria-label="Naučené kartičky"
          aria-valuetext={`Umíš ${umim} z ${karticky.length}`}
          value={umim}
          max={karticky.length}
        />
      </div>

      {karta ? (
        <>
          <p className="mb-3.5 text-[16px] text-inkoust-2">
            {cz(`Kartičky – zbývá ${pocet(fronta.length, ['kartička', 'kartičky', 'kartiček'])}`)}
          </p>
          <div ref={kartaRef} key={karta.pojem} aria-live="polite">
            <OtaceciKarta karta={karta} otocena={otocena} onOtoc={() => setOtocena((o) => !o)} />
          </div>

          <div className="mt-6 min-h-[64px]">
            {otocena ? (
              <div className="grid grid-cols-2 gap-3">
                <Button variant="secondary" size="lg" className="!text-[18px]" onClick={() => dalsi(false)}>
                  Ještě ne
                </Button>
                <Button size="lg" className="!text-[18px]" onClick={() => dalsi(true)}>
                  Umím
                </Button>
              </div>
            ) : (
              <p className="pt-3 text-center text-[16px] text-inkoust-2">{cz('Nejdřív si zkus vzpomenout, pak kartičku otoč.')}</p>
            )}
          </div>

          {umim === 0 && !otocena && fronta.length === karticky.length && (
            <div className="mt-8 text-center">
              <Button variant="ghost" size="md" onClick={onHotovo}>
                Přeskočit a jít rovnou procvičovat
              </Button>
            </div>
          )}
        </>
      ) : (
        <section aria-live="polite">
          <p className="mb-3.5 text-[16px] text-inkoust-2">Kartičky</p>
          <h1 className="mb-3 text-[30px] leading-tight font-bold text-balance">Všechny kartičky umíš</h1>
          <p className="mb-8 text-[17px] text-pretty">{cz('Teď si to vyzkoušej. Za správné odpovědi dostaneš hvězdy.')}</p>
          <Button size="lg" className="w-full !text-[18px]" onClick={onHotovo}>
            Jdu procvičovat
          </Button>
        </section>
      )}
    </div>
  )
}

/** Lekce z kartiček: balíček (jen při prvním průchodu), potom procvičování s hvězdami. */
export const Karticky: FC<{ lekceId: string; onZavrit: () => void }> = ({ lekceId, onZavrit }) => {
  const lekce = KARTICKY[lekceId]
  const [balicekHotov, setBalicekHotov] = useState(false)
  const ulohy = useMemo(() => michej(lekce.ulohy), [lekce])

  if (!balicekHotov) return <Balicek karticky={lekce.karticky} onHotovo={() => setBalicekHotov(true)} onZavrit={onZavrit} />

  return (
    <Lekce id={lekceId} zadani={(u) => u.otazka} polozky={ulohy} onZavrit={onZavrit}>
      {(u, o) => (
        <>
          <div className="mb-6 grid min-h-[120px] place-items-center rounded-l border-2 border-b-[5px] border-inkoust-3 bg-papir px-5 py-6 text-center">
            <p className="text-[28px] leading-[1.3] font-semibold text-balance">{cz(u.karta)}</p>
          </div>
          <Vyber
            moznosti={u.moznosti}
            spravna={u.spravna}
            vysvetleni={u.vysvetleni}
            nadpisSpatne={nadpisChyby}
            {...o}
          />
        </>
      )}
    </Lekce>
  )
}
