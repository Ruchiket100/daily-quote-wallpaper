import Image from "next/image";

export default function Home() {
	return (
		<div className="min-h-screen w-full bg-black text-white flex items-center justify-center px-6">
			<div className="mx-auto w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
				{/* LEFT: TEXT */}
				<div className="flex flex-col gap-6">
					<h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-tight">
						A new quote
						<br />
						on your lock screen.
						<br />
						<span className="text-gray-400">Every single day.</span>
					</h1>

					<p className="text-gray-400 max-w-md text-lg leading-relaxed">
						Create a beautiful daily quote wallpaper for your iPhone
						— updated automatically using iOS automation.
					</p>

					<div className="flex gap-4 mt-2">
						<button className="px-5 py-3 bg-white text-black font-medium rounded-xl hover:bg-gray-200 transition">
							Create My Quote
						</button>
						<button className="px-5 py-3 border border-white/20 rounded-xl hover:border-white/40 transition">
							How it works
						</button>
					</div>

					<span className="text-sm text-gray-500">
						No app install • iOS 16+ • Free to try
					</span>
				</div>

				{/* RIGHT: PHONE MOCK */}
				<div className="flex justify-center">
					<div className="relative w-[280px] h-[580px] rounded-[3rem] bg-gradient-to-b from-neutral-700 to-neutral-900 p-[6px] shadow-2xl">
						<div className="w-full h-full rounded-[2.6rem] bg-black overflow-hidden relative">
							{/* Notch */}
							<div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-5 rounded-full bg-neutral-800 z-10" />

							{/* Wallpaper preview */}
							<div className="h-full flex flex-col items-center justify-center px-6 text-center">
								<p className="text-xl font-semibold leading-snug">
									“Small steps every day
									<br />
									lead to big changes.”
								</p>

								<span className="mt-6 text-sm text-gray-400">
									Tuesday • Jan 16
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
