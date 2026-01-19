import { ImageResponse } from "next/og";

export const runtime = "edge";

type QuoteResponse = {
	quote: string;
};

export async function GET() {
	try {
		const response = await fetch(
			"https://quotes-api-self.vercel.app/quote",
			{ cache: "no-store" }
		);

		if (!response.ok) {
			throw new Error("Failed to fetch quote");
		}

		const data: QuoteResponse = await response.json();
		const quote = data.quote;

		return new ImageResponse(
			(
				<div
					style={{
						display: "flex",
						justifyContent: "center",
						alignItems: "center",
						backgroundColor: "black",
						color: "white",
						width: "720px",
						height: "1280px",
						padding: "3rem",
						textAlign: "center",
					}}
				>
					<i>{quote}</i>
				</div>
			),
			{
				width: 720,
				height: 1280,
			}
		);
	} catch (e: unknown) {
		const message =
			e instanceof Error ? e.message : "Unknown error occurred";

		console.error(message);

		return new Response("Failed to generate the image", {
			status: 500,
		});
	}
}
