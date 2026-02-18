import { ImageResponse } from "next/og";

export const runtime = "edge";

type QuoteResponse = {
	data: {
		author: string;
		quote: string;
	};
};

export async function GET() {
	try {
		const response = await fetch("https://stoic.tekloon.net/stoic-quote", {
			cache: "no-store",
		});

		if (!response.ok) {
			throw new Error("Failed to fetch quote");
		}

		const data: QuoteResponse = await response.json();
		const { quote, author } = data.data;

		return new ImageResponse(
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
					alignItems: "center",
					backgroundColor: "black",
					color: "white",
					width: "720px",
					height: "1280px",
					padding: "3rem",
					textAlign: "center",
					gap: "2rem",
				}}
			>
				<i style={{ fontSize: "2rem" }}>{quote}</i>
				<p style={{ fontSize: "1.5rem", opacity: 0.8 }}>— {author}</p>
			</div>,
			{
				width: 720,
				height: 1280,
			},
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
