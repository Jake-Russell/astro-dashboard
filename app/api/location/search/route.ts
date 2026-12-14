import { NextRequest, NextResponse } from "next/server";
import { NOMINATIM_BASE_URL, NOMINATIM_HEADERS } from "../consts";
import type { LocationSearchResponse, NominatimSearchResponse } from "../types";

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const location = searchParams.get("location");

    if (!location)
        return NextResponse.json({ error: "Location parameter is required" }, { status: 400 });

    const url = new URL("/search", NOMINATIM_BASE_URL);
    url.searchParams.set("q", location);
    url.searchParams.set("format", "json");
    url.searchParams.set("limit", "1");

    try {
        const res = await fetch(url, {
            headers: NOMINATIM_HEADERS,
            signal: AbortSignal.timeout(15000),
        });

        if (!res.ok) {
            return NextResponse.json(
                { error: `Nominatim API Error: ${res.status}` },
                { status: res.status },
            );
        }

        const data: NominatimSearchResponse = await res.json();

        if (!data || data.length === 0) {
            return NextResponse.json(
                { error: "No location found for the given search term" },
                { status: 404 },
            );
        }

        const displayName = `${data[0].display_name.split(",")[0]},${data[0].display_name.split(",").at(-1)}`;

        const response: LocationSearchResponse = {
            latitude: parseFloat(data[0].lat),
            longitude: parseFloat(data[0].lon),
            displayName,
        };

        return NextResponse.json(response);
    } catch (e: unknown) {
        const message = e instanceof Error ? e.message : String(e);
        return NextResponse.json({ error: `Network error: ${message}` }, { status: 500 });
    }
}
