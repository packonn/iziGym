import { useState } from "react"
import { XMarkIcon } from "@heroicons/react/24/outline"

// Passer à false pour masquer le bandeau ET l'écran travaux du header après la réouverture
export const IS_FERMETURE_NOEL_ACTIVE = true

// Passer à false pour réafficher provisoirement les blocs/boutons "1ère séance gratuite"
export const HIDE_SEANCE_GRATUITE = true

const SnowflakeIcon = ({ className = "w-4 h-4" }) => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="1.8"
		strokeLinecap="round"
		strokeLinejoin="round"
		className={className}
		aria-hidden="true"
	>
		<line x1="12" y1="2" x2="12" y2="22" />
		<line x1="2" y1="12" x2="22" y2="12" />
		<line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
		<line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
		<polyline points="9 4 12 7 15 4" />
		<polyline points="9 20 12 17 15 20" />
		<polyline points="4 9 7 12 4 15" />
		<polyline points="20 9 17 12 20 15" />
	</svg>
)

export const CarteFermetureNoel = () => {
	if (!IS_FERMETURE_NOEL_ACTIVE) return null

	return (
		<div
			role="region"
			aria-label="Fermeture de Noël pour travaux"
			className="relative w-full max-w-[1040px] mx-auto flex flex-col items-center text-center text-white px-2 sm:px-6 py-4 sm:py-6"
		>
			{/* Flocons festifs subtils autour du hero */}
			<SnowflakeIcon className="pointer-events-none select-none absolute -top-2 left-4 sm:left-10 w-12 h-12 sm:w-16 sm:h-16 text-amber-200/20 hidden sm:block" />
			<SnowflakeIcon className="pointer-events-none select-none absolute top-10 right-4 sm:right-12 w-10 h-10 sm:w-14 sm:h-14 text-primary/30 hidden sm:block" />
			<SnowflakeIcon className="pointer-events-none select-none absolute bottom-6 left-8 w-9 h-9 text-white/15 hidden lg:block" />
			<SnowflakeIcon className="pointer-events-none select-none absolute bottom-2 right-16 w-12 h-12 text-amber-200/20 hidden lg:block" />

			{/* Badge festif */}
			<span className="inline-flex items-center gap-2 rounded-full border border-amber-200/50 bg-[#161618]/80 backdrop-blur-md px-5 py-1.5 text-[12px] sm:text-[14px] font-anton uppercase tracking-[2px] text-amber-200 shadow-lg">
				<SnowflakeIcon className="w-4 h-4 text-amber-200" />
				Fermeture de Noël • Joyeuses fêtes
				<SnowflakeIcon className="w-4 h-4 text-amber-200" />
			</span>

			{/* Grand titre plein header style IZI GYM */}
			<div className="mt-5 sm:mt-6 -rotate-2 flex flex-col items-center">
				<p className="font-great text-primary text-[56px] sm:text-[84px] lg:text-[106px] leading-[0.9] drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]">
					Fermeture pour
				</p>
				<h1 className="font-anton text-white text-[62px] sm:text-[98px] lg:text-[128px] uppercase leading-[0.95] tracking-[3px] -mt-1 sm:-mt-2 drop-shadow-[0_10px_30px_rgba(0,0,0,0.7)]">
					TRAVAUX
				</h1>
			</div>

			{/* Double encart pleine largeur : Dates de fermeture + Réouverture officielle */}
			<div className="mt-8 sm:mt-10 w-full max-w-[900px] grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
				{/* Période de fermeture */}
				<div className="relative rounded-2xl border-2 border-white/20 bg-[#161618]/85 backdrop-blur-md px-6 py-6 sm:py-7 flex flex-col items-center justify-center shadow-2xl">
					<p className="font-roboto text-[12px] sm:text-[14px] font-bold uppercase tracking-[2px] text-amber-200/90">
						La salle sera fermée
					</p>
					<p className="mt-2 font-anton text-[26px] sm:text-[32px] lg:text-[36px] uppercase tracking-[1px] text-white leading-tight">
						Du 14 décembre au 5 janvier inclus
					</p>
				</div>

				{/* Réouverture officielle */}
				<div className="relative rounded-2xl border-2 border-amber-200/40 bg-gradient-to-r from-[#BF5717] via-primary to-[#BF5717] px-6 py-6 sm:py-7 flex flex-col items-center justify-center shadow-[0_16px_45px_-10px_rgba(217,113,46,0.7)]">
					<p className="font-roboto text-[12px] sm:text-[14px] font-bold uppercase tracking-[2px] text-amber-100">
						★ Réouverture officielle ★
					</p>
					<p className="mt-2 font-anton text-[32px] sm:text-[38px] lg:text-[44px] uppercase tracking-[1.5px] text-white leading-none">
						Le 6 janvier 2027
					</p>
				</div>
			</div>

			{/* Message chaleureux */}
			<p className="mt-7 font-roboto text-[15px] sm:text-[18px] text-white/90 leading-relaxed max-w-[680px] drop-shadow">
				On se refait une beauté pour mieux vous accueillir ! Toute l&apos;équipe{" "}
				<strong className="font-bold text-primary">IZI GYM</strong> vous souhaite de très belles fêtes de fin d&apos;année.
			</p>
		</div>
	)
}

const BandeauFermetureNoel = () => {
	const [isVisible, setIsVisible] = useState(true)

	if (!IS_FERMETURE_NOEL_ACTIVE || !isVisible) return null

	return (
		<div
			role="region"
			aria-label="Annonce de fermeture exceptionnelle pour travaux"
			className="relative overflow-hidden bg-gradient-to-r from-[#A84812] via-[#D9712E] to-[#A84812] text-white border-b border-amber-200/30 shadow-md"
		>
			{/* Flocons décoratifs en arrière-plan */}
			<SnowflakeIcon className="pointer-events-none select-none absolute -left-2 top-1/2 -translate-y-1/2 w-14 h-14 text-amber-100/15 hidden sm:block" />
			<SnowflakeIcon className="pointer-events-none select-none absolute left-20 -top-3 w-8 h-8 text-white/15 hidden lg:block" />
			<SnowflakeIcon className="pointer-events-none select-none absolute right-24 -bottom-3 w-9 h-9 text-white/15 hidden lg:block" />
			<SnowflakeIcon className="pointer-events-none select-none absolute right-8 top-1/2 -translate-y-1/2 w-14 h-14 text-amber-100/15 hidden sm:block" />

			<div className="container relative py-2.5 pr-10 md:pr-12">
				<div className="flex flex-col md:flex-row items-center justify-center gap-y-1.5 gap-x-3 text-center">
					{/* Badge festif */}
					<span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/90 border border-amber-200/40 px-3 py-0.5 text-[12px] font-anton uppercase tracking-[1.2px] text-amber-200 shrink-0">
						<SnowflakeIcon className="w-3.5 h-3.5 text-amber-200" />
						Fermeture de Noël • Travaux
					</span>

					{/* Message principal */}
					<p className="font-roboto text-[13px] sm:text-[14px] md:text-[15px] leading-snug text-white">
						La salle sera fermée pour travaux{" "}
						<strong className="font-bold underline decoration-amber-200/80 underline-offset-2">
							du 14 décembre au 5 janvier inclus
						</strong>
						.
					</p>

					{/* Pastille de réouverture */}
					<span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-1 text-[12px] sm:text-[13px] font-anton uppercase tracking-[0.8px] text-white shadow-sm shrink-0">
						<span className="text-amber-300" aria-hidden="true">
							★
						</span>
						Réouverture officielle le 6 janvier 2027
					</span>
				</div>

				{/* Bouton de fermeture discret */}
				<button
					type="button"
					onClick={() => setIsVisible(false)}
					aria-label="Fermer le bandeau d'annonce"
					className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/80 hover:text-white hover:bg-black/20 transition-colors"
				>
					<XMarkIcon className="w-4 h-4" aria-hidden="true" />
				</button>
			</div>
		</div>
	)
}

export default BandeauFermetureNoel
