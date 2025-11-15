--
-- PostgreSQL database dump
--

\restrict vAjOjzfhNy5gsYneZwZGb72QvjnXadFkvEbswfgS66p8optEdEKPgTmIb4gEnPQ

-- Dumped from database version 15.14 (Debian 15.14-1.pgdg13+1)
-- Dumped by pg_dump version 15.14 (Debian 15.14-1.pgdg13+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


--
-- Name: album_artists; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.album_artists (
    id text NOT NULL,
    "albumId" text NOT NULL,
    "artistId" text NOT NULL,
    "order" integer DEFAULT 0 NOT NULL
);


--
-- Name: albums; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.albums (
    id text NOT NULL,
    "spotifyId" text NOT NULL,
    name text NOT NULL,
    "albumType" text NOT NULL,
    "totalTracks" integer NOT NULL,
    "releaseDate" text,
    "releaseDatePrecision" text,
    "imageUrl" text,
    "spotifyUrl" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


--
-- Name: artist_preferences; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.artist_preferences (
    id text NOT NULL,
    "userId" text NOT NULL,
    "artistId" text NOT NULL,
    "playlistHistoryId" text NOT NULL,
    count integer NOT NULL
);


--
-- Name: artists; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.artists (
    id text NOT NULL,
    "spotifyId" text NOT NULL,
    name text NOT NULL,
    popularity integer,
    genres text[],
    "imageUrl" text,
    "followerCount" integer,
    "spotifyUrl" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


--
-- Name: created_playlists; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.created_playlists (
    id text NOT NULL,
    "userId" text NOT NULL,
    "playlistName" text NOT NULL,
    description text,
    "isPublic" boolean DEFAULT false NOT NULL,
    collaborative boolean DEFAULT false NOT NULL,
    "spotifyPlaylistId" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


--
-- Name: listening_history; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.listening_history (
    id text NOT NULL,
    "userId" text NOT NULL,
    "trackId" text NOT NULL,
    "playedAt" timestamp(3) without time zone NOT NULL,
    "msPlayed" integer,
    context text
);


--
-- Name: playlist_entries; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.playlist_entries (
    id text NOT NULL,
    "trackId" text NOT NULL,
    "playlistHistoryId" text,
    "createdPlaylistId" text,
    "addedAt" timestamp(3) without time zone NOT NULL,
    "position" integer NOT NULL,
    "addedBy" text
);


--
-- Name: playlist_history; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.playlist_history (
    id text NOT NULL,
    "userId" text NOT NULL,
    "spotifyPlaylistId" text NOT NULL,
    "playlistName" text NOT NULL,
    description text,
    "snapshotId" text NOT NULL,
    "isPublic" boolean,
    collaborative boolean,
    "followerCount" integer,
    "capturedAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: track_artists; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.track_artists (
    id text NOT NULL,
    "trackId" text NOT NULL,
    "artistId" text NOT NULL,
    "order" integer DEFAULT 0 NOT NULL
);


--
-- Name: tracks; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.tracks (
    id text NOT NULL,
    "spotifyId" text NOT NULL,
    name text NOT NULL,
    popularity integer,
    "durationMs" integer NOT NULL,
    "discNumber" integer NOT NULL,
    "trackNumber" integer NOT NULL,
    explicit boolean NOT NULL,
    "isPlayable" boolean DEFAULT true NOT NULL,
    "previewUrl" text,
    "isLocal" boolean DEFAULT false NOT NULL,
    isrc text,
    ean text,
    upc text,
    "albumId" text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


--
-- Name: users; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.users (
    id text NOT NULL,
    email text NOT NULL,
    name text,
    image text,
    password text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL,
    "spotifyId" text,
    "spotifyAccessToken" text,
    "spotifyRefreshToken" text,
    "spotifyTokenExpiry" timestamp(3) without time zone,
    "spotifyScopes" text[] DEFAULT ARRAY[]::text[]
);


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
64f14baa-ee4f-4cb1-8111-376053571969	e700d248633a13a14568923ea451c24d24e11c5c3d4f2a1f605fa53952a4937c	2025-10-14 20:21:04.956199+00	20251014202104_regroovedb	\N	\N	2025-10-14 20:21:04.898728+00	1
857233ce-ce59-4134-873e-5d48b1c97a9f	188e1e73c784c225b3a5e23764f59c8c615a920d3c486369c35bf104ac55525e	2025-10-16 00:55:49.696874+00	20251016005549_add_artist_preferences	\N	\N	2025-10-16 00:55:49.689475+00	1
b8c0355f-6b76-4369-94be-5d6e682c8c1b	4871bf86f0a35685f48c7411b02f7f7e894d86e3657941b6d9b708905dd2b01e	2025-10-27 21:56:11.891504+00	20251027215611_add_spotify_scopes	\N	\N	2025-10-27 21:56:11.889112+00	1
2fb6a9e4-82f2-4adf-8a72-db5d6eed4256	2925ede490986a543f0f3580f1b555b463d35be2825dd6ff17f9f36797fc215a	2025-10-27 22:12:53.291784+00	20251027221253_add_spotify_scopes2	\N	\N	2025-10-27 22:12:53.28977+00	1
22265043-0f4d-4575-b5d2-b8ea73190b71	8de2a7062fe6c069c08b5da4b90c4aef2e5da088698413a265049dd5d34b7007	2025-10-27 22:23:32.889017+00	20251027222332_add_spotify_scopes	\N	\N	2025-10-27 22:23:32.886969+00	1
\.


--
-- Data for Name: album_artists; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.album_artists (id, "albumId", "artistId", "order") FROM stdin;
\.


--
-- Data for Name: albums; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.albums (id, "spotifyId", name, "albumType", "totalTracks", "releaseDate", "releaseDatePrecision", "imageUrl", "spotifyUrl", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: artist_preferences; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.artist_preferences (id, "userId", "artistId", "playlistHistoryId", count) FROM stdin;
\.


--
-- Data for Name: artists; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.artists (id, "spotifyId", name, popularity, genres, "imageUrl", "followerCount", "spotifyUrl", "createdAt", "updatedAt") FROM stdin;
cmhkzlcfl000209oxrk8l1ctn	6kACVPfCOnqzgfEF5ryl0x	Johnny Cash	73	{"classic country","outlaw country",country}	https://i.scdn.co/image/ab6761610000e5eb94a8326675bfcafb20f0a235	6917031	https://api.spotify.com/v1/artists/6kACVPfCOnqzgfEF5ryl0x?locale=*	2025-11-04 19:53:35.793	2025-11-13 23:31:16.021
cmguebm7z000c09bfl03nug8p	0tHPntFCJ48YjmDZ8utweA	Wildchild	30	{}	https://i.scdn.co/image/ab67616d0000b273cac8b2a021e6ab091cdff2bc	4247	https://api.spotify.com/v1/artists/0tHPntFCJ48YjmDZ8utweA?locale=*	2025-10-17 05:16:09.4	2025-10-17 05:16:09.4
cmhy71egj000a09mvd4bysnh1	6USv9qhCn6zfxlBQIYJ9qs	Dominic Fike	75	{}	https://i.scdn.co/image/ab6761610000e5ebf2903326ec44d5ecb37dcad9	2230684	https://api.spotify.com/v1/artists/6USv9qhCn6zfxlBQIYJ9qs?locale=*	2025-11-14 01:43:02.501	2025-11-14 01:43:02.501
cmguebm8u000g09bf0yipmqx7	6FD0unjzGQhX3b6eMccMJe	Ghostface Killah	62	{"east coast hip hop","hardcore hip hop","hip hop"}	https://i.scdn.co/image/ee2180486a42e11b6a0dfafdba9e2dbb9297a9b3	993701	https://api.spotify.com/v1/artists/6FD0unjzGQhX3b6eMccMJe?locale=*	2025-10-17 05:16:09.4	2025-10-17 05:16:09.4
cmgu6vyzm000209bfjdo6tew7	4V8LLVI7PbaPR0K2TGSxFF	Tyler, The Creator	87	{}	https://i.scdn.co/image/ab6761610000e5ebdf2728294ff77dd11eeb18fb	24539525	https://api.spotify.com/v1/artists/4V8LLVI7PbaPR0K2TGSxFF?locale=*	2025-10-17 01:48:02.127	2025-11-10 22:56:00.578
cmguebm8o000f09bfmg169u1a	0b3fYxnG6tlR0zLtBJd8DF	DANGERDOOM	53	{}	https://i.scdn.co/image/135934b2b384817e7727d303c23a22dfe84ace90	351687	https://api.spotify.com/v1/artists/0b3fYxnG6tlR0zLtBJd8DF?locale=*	2025-10-17 05:16:09.4	2025-11-12 07:44:49.231
cmgu6vyzv000409bfufosgxs1	2YZyLoL8N0Wb9xBt1NhZWg	Kendrick Lamar	89	{"hip hop","west coast hip hop"}	https://i.scdn.co/image/ab6761610000e5eb39ba6dcd4355c03de0b50918	44748029	https://api.spotify.com/v1/artists/2YZyLoL8N0Wb9xBt1NhZWg?locale=*	2025-10-17 01:48:02.127	2025-11-10 22:56:00.578
cmgueg1eo000r09bfvb3c8on6	5IcR3N7QB1j6KBL8eImZ8m	ScHoolboy Q	71	{}	https://i.scdn.co/image/ab6761610000e5eba59f2f483877c8d0142f71f3	5036197	https://api.spotify.com/v1/artists/5IcR3N7QB1j6KBL8eImZ8m?locale=*	2025-10-17 05:19:35.707	2025-10-17 05:19:35.707
cmgueg1en000n09bf0aci7g1v	6Jrxnp0JgqmeUX1veU591p	Santigold	63	{}	https://i.scdn.co/image/ab6761610000e5eb8d7a5250b491f705d4f060b6	801130	https://api.spotify.com/v1/artists/6Jrxnp0JgqmeUX1veU591p?locale=*	2025-10-17 05:19:35.707	2025-10-17 05:19:35.707
cmgueg1ep000w09bf8ncr83nq	4yJHrytMK7mqtKsXVGaBNg	Fana Hues	55	{"alternative r&b"}	https://i.scdn.co/image/ab6761610000e5eb063bccd9d16924d8824389bb	134527	https://api.spotify.com/v1/artists/4yJHrytMK7mqtKsXVGaBNg?locale=*	2025-10-17 05:19:35.708	2025-10-17 05:26:15.972
cmgueg1ep000v09bf3mqo845r	5oNgAs7j5XcBMzWv3HAnHG	DJ Drama	58	{"southern hip hop"}	https://i.scdn.co/image/ab6761610000e5eb53ab08562b594332034c6aca	1428275	https://api.spotify.com/v1/artists/5oNgAs7j5XcBMzWv3HAnHG?locale=*	2025-10-17 05:19:35.707	2025-10-17 05:26:15.972
cmgueg1ff001w09bf0n3lcg9h	7e36DF0IaZI4JXfIf95ppT	Big Gipp	32	{"southern hip hop"}	https://i.scdn.co/image/ab67616d0000b2734ccd9b019279b27ce1dd3475	22324	https://api.spotify.com/v1/artists/7e36DF0IaZI4JXfIf95ppT?locale=*	2025-10-17 05:19:35.712	2025-10-17 05:19:35.712
cmgu6vyzw000609bf06up1qir	1jiZvw42D4oquLl24x2VWV	Lefty Gunplay	67	{}	https://i.scdn.co/image/ab6761610000e5ebacba798c2aa187d30770ed5a	81055	https://api.spotify.com/v1/artists/1jiZvw42D4oquLl24x2VWV?locale=*	2025-10-17 01:48:02.127	2025-11-10 22:56:00.578
cmgueg1eo000o09bfhdgmc1o3	4E2rKHVDssGJm2SCDOMMJB	Doechii	76	{}	https://i.scdn.co/image/ab6761610000e5ebca2fee52c41d3f58ceb6474b	3211320	https://api.spotify.com/v1/artists/4E2rKHVDssGJm2SCDOMMJB?locale=*	2025-10-17 05:19:35.707	2025-10-17 05:26:15.971
cmguebm8v000i09bfohhap7y5	1rJkz5vopfGxTUGFNB3o4G	Quasimoto	45	{"experimental hip hop","alternative hip hop","jazz rap","underground hip hop"}	https://i.scdn.co/image/2f67da356f964d7848a11f9951f6a1009565d750	324248	https://api.spotify.com/v1/artists/1rJkz5vopfGxTUGFNB3o4G?locale=*	2025-10-17 05:16:09.4	2025-10-17 05:26:15.974
cmgueg1f6001d09bf43573fcp	44TGR1CzjKBxSHsSEy7bi9	Woodkid	63	{}	https://i.scdn.co/image/ab6761610000e5eb75b44a5ac0ce26ea18e05265	895293	https://api.spotify.com/v1/artists/44TGR1CzjKBxSHsSEy7bi9?locale=*	2025-10-17 05:19:35.71	2025-11-02 21:41:32.313
cmgueg1fe001r09bfjdo5coew	6beUvFUlKliUYJdLOXNj9C	King Princess	59	{}	https://i.scdn.co/image/ab6761610000e5eb93aabf622c4b901548712c02	1755740	https://api.spotify.com/v1/artists/6beUvFUlKliUYJdLOXNj9C?locale=*	2025-10-17 05:19:35.712	2025-10-17 05:26:15.976
cmgu6vyz5000009bf8a2du7yn	55Aa2cqylxrFIXC767Z865	Lil Wayne	86	{rap,"hip hop"}	https://i.scdn.co/image/ab6761610000e5eb998010cd1075921b5faf16b2	17943630	https://api.spotify.com/v1/artists/55Aa2cqylxrFIXC767Z865?locale=*	2025-10-17 01:48:02.127	2025-11-02 21:41:32.313
cmguebm8v000j09bflduxfltw	2dBj3prW7gP9bCCOIQeDUf	Danger Mouse	69	{}	https://i.scdn.co/image/ab6761610000e5eb02b986f57904bca3190d8f2b	279782	https://api.spotify.com/v1/artists/2dBj3prW7gP9bCCOIQeDUf?locale=*	2025-10-17 05:16:09.4	2025-11-12 07:44:49.231
cmgueg1eo000q09bfxb0faus6	3tlXnStJ1fFhdScmQeLpuG	Brent Faiyaz	79	{r&b}	https://i.scdn.co/image/ab6761610000e5eb2af1d912483f27af21eba49f	7866212	https://api.spotify.com/v1/artists/3tlXnStJ1fFhdScmQeLpuG?locale=*	2025-10-17 05:19:35.708	2025-10-17 05:26:15.972
cmgueg1en000m09bfmjaagdio	0fGcIStdT1OpFFhOC7Wp36	Teezo Touchdown	63	{}	https://i.scdn.co/image/ab6761610000e5eb8c248ffca9237c963ad743a4	438177	https://api.spotify.com/v1/artists/0fGcIStdT1OpFFhOC7Wp36?locale=*	2025-10-17 05:19:35.707	2025-11-02 21:41:32.316
cmgueg1fj002909bfpkd2sq6t	6U1dV7aL68N7Gb0Naq34V5	REI AMI	87	{}	https://i.scdn.co/image/ab6761610000e5ebeb39ded0900c3e50e3d7ba68	289414	https://api.spotify.com/v1/artists/6U1dV7aL68N7Gb0Naq34V5?locale=*	2025-10-17 05:19:35.713	2025-11-02 21:41:32.316
cmguebm8x000l09bfq01ynf25	2pAWfrd7WFF3XhVt9GooDL	MF DOOM	73	{"experimental hip hop","east coast hip hop","jazz rap","alternative hip hop"}	https://i.scdn.co/image/ab6761610000e5eb6c8167ef48a872b6f190078f	4029588	https://api.spotify.com/v1/artists/2pAWfrd7WFF3XhVt9GooDL?locale=*	2025-10-17 05:16:09.4	2025-11-12 07:44:49.231
cmgu6vyzm000109bf14d5ny2i	2qoQgPAilErOKCwE2Y8wOG	GloRilla	76	{}	https://i.scdn.co/image/ab6761610000e5ebc33cf3ad025517202d8efbc0	2558592	https://api.spotify.com/v1/artists/2qoQgPAilErOKCwE2Y8wOG?locale=*	2025-10-17 01:48:02.127	2025-11-02 21:41:32.313
cmgu6vyzw000709bfksl8ol31	3DbwFQlvLxRSi2uX8mf81A	Sexyy Red	74	{}	https://i.scdn.co/image/ab6761610000e5ebd341871daa2c688ea24dcf02	2317986	https://api.spotify.com/v1/artists/3DbwFQlvLxRSi2uX8mf81A?locale=*	2025-10-17 01:48:02.127	2025-11-02 21:41:32.313
cmgueg1fl002j09bfn12m7gui	1eDupbD9kIx8UaZlzcBG5r	samUIL Lee	80	{}	https://i.scdn.co/image/ab6761610000e5ebef3d68d238f4e55d5dd81afe	19111	https://api.spotify.com/v1/artists/1eDupbD9kIx8UaZlzcBG5r?locale=*	2025-10-17 05:19:35.714	2025-11-02 21:41:32.314
cmgueg1eo000t09bfdnxhi1nl	4O15NlyKLIASxsJ0PrXPfz	Lil Uzi Vert	81	{"melodic rap"}	https://i.scdn.co/image/ab6761610000e5eba8ce348f34f18241d3249fa9	19218394	https://api.spotify.com/v1/artists/4O15NlyKLIASxsJ0PrXPfz?locale=*	2025-10-17 05:19:35.707	2025-10-17 05:26:15.973
cmgueg1fg001y09bfu2iuv5cz	7Dnu2NmddNymEI2LMZVH5v	Sleepy Brown	56	{}	https://i.scdn.co/image/ab6761610000e5eb8363b7f2bc77943132c81cfc	45187	https://api.spotify.com/v1/artists/7Dnu2NmddNymEI2LMZVH5v?locale=*	2025-10-17 05:19:35.712	2025-10-17 05:26:15.978
cmgueg1fc001p09bfi1ilhfzj	3PyJHH2wyfQK3WZrk9rpmP	Ashnikko	71	{}	https://i.scdn.co/image/ab6761610000e5eb106956a77e6a4fc74598c6a8	2615141	https://api.spotify.com/v1/artists/3PyJHH2wyfQK3WZrk9rpmP?locale=*	2025-10-17 05:19:35.712	2025-11-02 21:41:32.314
cmgueg1f6001f09bfw7csjxa7	6e3pZKXUxrPfnUPJ960Hd9	Pomme	66	{"french pop"}	https://i.scdn.co/image/ab6761610000e5eb72871333b776c41403b2f873	788989	https://api.spotify.com/v1/artists/6e3pZKXUxrPfnUPJ960Hd9?locale=*	2025-10-17 05:19:35.711	2025-11-02 21:41:32.315
cmhkzlcg8000409ox7zy612ga	7FIoB5PHdrMZVC3q2HE5MS	George Harrison	67	{}	https://i.scdn.co/image/ab6761610000e5eb0d50c5a88d44de4a2dc60dc1	3080195	https://api.spotify.com/v1/artists/7FIoB5PHdrMZVC3q2HE5MS?locale=*	2025-11-04 19:53:35.793	2025-11-13 23:31:16.021
cmguebm7z000d09bfydfkyumb	5LhTec3c7dcqBvpLRWbMcf	Madlib	65	{"alternative hip hop","experimental hip hop","jazz rap"}	https://i.scdn.co/image/ab6761610000e5ebdb860c843b90fdea28f670d6	563577	https://api.spotify.com/v1/artists/5LhTec3c7dcqBvpLRWbMcf?locale=*	2025-10-17 05:16:09.4	2025-11-12 07:44:49.231
cmgueg1fb001o09bfk1nvelak	2Ju0kEPJxYUo0XM2PNUGeL	Jarina De Marco	48	{}	https://i.scdn.co/image/ab6761610000e5ebc255f2aecd6abbfa9b06f891	20240	https://api.spotify.com/v1/artists/2Ju0kEPJxYUo0XM2PNUGeL?locale=*	2025-10-17 05:19:35.711	2025-10-17 05:19:35.711
cmgueg1ff001u09bfnr4u38v3	2LiWxiQzuD9nmWQ6NCA8Gd	B-Real	53	{"west coast hip hop"}	https://i.scdn.co/image/ab6761610000e5eb08c0cfa0e29b517ae985d3f6	138890	https://api.spotify.com/v1/artists/2LiWxiQzuD9nmWQ6NCA8Gd?locale=*	2025-10-17 05:19:35.712	2025-10-17 05:19:35.712
cmgueg1ff001x09bfzp5cml2x	3ipn9JLAPI5GUEo4y4jcoi	Ludacris	76	{"southern hip hop"}	https://i.scdn.co/image/adcc1cb654e89f2e404688ae0d1bbc942ce02e5d	3418805	https://api.spotify.com/v1/artists/3ipn9JLAPI5GUEo4y4jcoi?locale=*	2025-10-17 05:19:35.712	2025-10-17 05:19:35.712
cmgueg1fl002k09bfxw3a9nz0	2DSE0PhxKUmTPLfZm13sup	Rumi	73	{}	https://i.scdn.co/image/ab6761610000e5eb6d3e66c13c41092e46da8f01	197216	https://api.spotify.com/v1/artists/2DSE0PhxKUmTPLfZm13sup?locale=*	2025-10-17 05:19:35.714	2025-10-17 05:19:35.714
cmgueg1eo000u09bfvf6z76cr	20wkVLutqVOYrc0kxFs7rA	Daniel Caesar	83	{}	https://i.scdn.co/image/ab6761610000e5ebe4d94f7cbebb17504c25d419	10954912	https://api.spotify.com/v1/artists/20wkVLutqVOYrc0kxFs7rA?locale=*	2025-10-17 05:19:35.707	2025-10-17 05:26:15.971
cmhkzlcfl000309oxtro3vjfl	74ASZWbe4lXaubB36ztrGX	Bob Dylan	74	{"folk rock",folk,singer-songwriter,"roots rock","country rock"}	https://i.scdn.co/image/ab6761610000e5eb791742524609864273747ef5	7382301	https://api.spotify.com/v1/artists/74ASZWbe4lXaubB36ztrGX?locale=*	2025-11-04 19:53:35.793	2025-11-13 23:31:16.021
cmgueg1f6001e09bfzsy577c1	5j4HeCoUlzhfWtjAfM1acR	Stromae	73	{"french pop"}	https://i.scdn.co/image/ab6761610000e5ebcc129f1c9b5047760d66aae2	3861236	https://api.spotify.com/v1/artists/5j4HeCoUlzhfWtjAfM1acR?locale=*	2025-10-17 05:19:35.711	2025-11-02 21:41:32.315
cmgueg1fi002609bfenv0yqw5	0RMJOzHDhAKY1o2j0W0vxY	EJAE	88	{k-pop}	https://i.scdn.co/image/ab6761610000e5eb823e267b7aeb50d2ab58cc94	435823	https://api.spotify.com/v1/artists/0RMJOzHDhAKY1o2j0W0vxY?locale=*	2025-10-17 05:19:35.713	2025-11-02 21:41:32.316
cmguebm8x000k09bfgwij7wjv	36zSkwftotDHslP3KUQpew	MED	44	{"alternative hip hop"}	https://i.scdn.co/image/9862cc0877c4cc169d89d0a792a441edc6e0bd78	44170	https://api.spotify.com/v1/artists/36zSkwftotDHslP3KUQpew?locale=*	2025-10-17 05:16:09.4	2025-11-12 07:44:49.231
cmgueg1f6001g09bfi54ykmt3	47mIJdHORyRerp4os813jD	League of Legends	77	{}	https://i.scdn.co/image/ab6761610000e5ebe80d1ffb81aa6503ad41c574	2105004	https://api.spotify.com/v1/artists/47mIJdHORyRerp4os813jD?locale=*	2025-10-17 05:19:35.71	2025-11-12 07:44:49.231
cmgu6vyzn000309bfiy3pnvjv	7tYKF4w9nC0nq9CsPZTHyP	SZA	88	{r&b}	https://i.scdn.co/image/ab6761610000e5ebfd0a9fb6c252a3ba44079acf	33179688	https://api.spotify.com/v1/artists/7tYKF4w9nC0nq9CsPZTHyP?locale=*	2025-10-17 01:48:02.127	2025-11-10 22:34:57.381
cmgueg1ff001v09bff0zzii2o	5NYWQ4EuTeESEUoZuR0Cv8	Konkrete	18	{"southern hip hop"}	https://i.scdn.co/image/ab6761610000e5eb59332c00545d30889c81fc41	2010	https://api.spotify.com/v1/artists/5NYWQ4EuTeESEUoZuR0Cv8?locale=*	2025-10-17 05:19:35.712	2025-10-17 05:19:35.712
cmgueg1f9001j09bfza14bumt	0FeWKiZSwBRdGzqeCdlH1a	Marcus King	62	{"modern blues","blues rock"}	https://i.scdn.co/image/ab6761610000e5eb61b1755ae106870fd27b03e0	371005	https://api.spotify.com/v1/artists/0FeWKiZSwBRdGzqeCdlH1a?locale=*	2025-10-17 05:19:35.711	2025-11-02 21:41:32.316
cmgu6vyzw000509bfm18xjda7	6fqjJNsLs7g6F3PXy01Xnw	AZ Chike	61	{hyphy}	https://i.scdn.co/image/ab6761610000e5eb8f044079ab705f6367228892	159989	https://api.spotify.com/v1/artists/6fqjJNsLs7g6F3PXy01Xnw?locale=*	2025-10-17 01:48:02.127	2025-11-02 21:41:32.316
cmgueg1f4001a09bfshybqomh	0N41KJ4H6bkPAm2tx7VS8C	Anna Wise	52	{"alternative r&b"}	https://i.scdn.co/image/ab6761610000e5ebb7f6ad465e06239674c744dc	80281	https://api.spotify.com/v1/artists/0N41KJ4H6bkPAm2tx7VS8C?locale=*	2025-10-17 05:19:35.71	2025-10-17 05:26:15.975
cmgueg1fg001z09bfffrug6a6	1QkusyyiLCVP97x3TADKV9	Jazze Pha	43	{}	https://i.scdn.co/image/42b3e28e38197793d8252d760b36283687331e40	9012	https://api.spotify.com/v1/artists/1QkusyyiLCVP97x3TADKV9?locale=*	2025-10-17 05:19:35.712	2025-10-17 05:26:15.979
cmgueg1fj002d09bfkdm1zncj	7JBaynR7JFeniONqbnn1U4	Andrew Choi	82	{k-pop}	https://i.scdn.co/image/ab6761610000e5eb63fd1d24444e5ef6865c670d	161926	https://api.spotify.com/v1/artists/7JBaynR7JFeniONqbnn1U4?locale=*	2025-10-17 05:19:35.714	2025-11-02 21:41:32.314
cmgueg1fj002c09bfo38bghql	7mW7Tv7NvywKKXqafZo0Lc	KPop Demon Hunters Cast	90	{k-pop}	https://i.scdn.co/image/ab67616d0000b2736c1334650ced0e28f0b2e13f	1640635	https://api.spotify.com/v1/artists/7mW7Tv7NvywKKXqafZo0Lc?locale=*	2025-10-17 05:19:35.713	2025-11-02 21:41:32.314
cmgueg1f0001009bfb437ypsu	6A43Djmhbe9100UwnI7epV	CAKE	61	{"alternative rock"}	https://i.scdn.co/image/ab6761610000e5ebb8bf71301acec36f0256c0f8	1312808	https://api.spotify.com/v1/artists/6A43Djmhbe9100UwnI7epV?locale=*	2025-10-17 05:19:35.709	2025-11-02 21:41:32.312
cmgueg1fd001q09bfuvwa33t0	2RGaw1ZrhxGfoikLAk4wuZ	Misha Mansoor	37	{}	https://i.scdn.co/image/ab67616d0000b273d587514a52e5ec003ef11ccf	7514	https://api.spotify.com/v1/artists/2RGaw1ZrhxGfoikLAk4wuZ?locale=*	2025-10-17 05:19:35.712	2025-11-02 21:41:32.314
cmgueg1f5001b09bfkbhgq168	5pKCCKE2ajJHZ9KAiaK11H	Rihanna	90	{}	https://i.scdn.co/image/ab6761610000e5ebcb565a8e684e3be458d329ac	69050055	https://api.spotify.com/v1/artists/5pKCCKE2ajJHZ9KAiaK11H?locale=*	2025-10-17 05:19:35.71	2025-11-02 21:41:32.315
cmgueg1fi002409bfrcwzqabb	2yNNYQBChuox9A5Ka93BIn	HUNTR/X	87	{k-pop}	https://i.scdn.co/image/ab67616d0000b2736c1334650ced0e28f0b2e13f	3588731	https://api.spotify.com/v1/artists/2yNNYQBChuox9A5Ka93BIn?locale=*	2025-10-17 05:19:35.713	2025-11-02 21:41:32.315
cmhkzlcfk000009oxaz6ttwn2	36QJpDe2go2KgaRleHCDTp	Led Zeppelin	76	{"classic rock",rock,"hard rock","rock and roll"}	https://i.scdn.co/image/207803ce008388d3427a685254f9de6a8f61dc2e	16011412	https://api.spotify.com/v1/artists/36QJpDe2go2KgaRleHCDTp?locale=*	2025-11-04 19:53:35.793	2025-11-13 23:31:16.021
cmgueg1fa001m09bf8a31e0gc	5cBFMoMgcAt03YL2r0tS25	Raja Kumari	61	{"desi hip hop","hindi hip hop"}	https://i.scdn.co/image/ab6761610000e5eb727df9daec6c6e9566696ab2	318615	https://api.spotify.com/v1/artists/5cBFMoMgcAt03YL2r0tS25?locale=*	2025-10-17 05:19:35.711	2025-10-17 05:19:35.711
cmgueg1fm002l09bffrnchwhm	0rIiNDJUesrgFPkYesJmKl	Jinu	73	{}	https://i.scdn.co/image/ab67616d0000b2737f0c699d4ed3d9c942ca6fdc	120732	https://api.spotify.com/v1/artists/0rIiNDJUesrgFPkYesJmKl?locale=*	2025-10-17 05:19:35.714	2025-10-17 05:19:35.714
cmgueg1fi002509bfyrd8elig	4frXpPxQQZwbCu3eTGnZEw	Thundercat	68	{}	https://i.scdn.co/image/ab6761610000e5eb6941830307896269157f7dd4	1523945	https://api.spotify.com/v1/artists/4frXpPxQQZwbCu3eTGnZEw?locale=*	2025-10-17 05:19:35.713	2025-10-17 05:26:15.974
cmguebm8v000h09bf0j7e4kbd	0wIb0PhwT3disoWykRhq6V	Viktor Vaughn	49	{"experimental hip hop","alternative hip hop"}	https://i.scdn.co/image/ab67616d0000b273d97a55d6ace2bf9e8ccb8cb1	235186	https://api.spotify.com/v1/artists/0wIb0PhwT3disoWykRhq6V?locale=*	2025-10-17 05:16:09.4	2025-10-17 05:26:15.975
cmgueg1f4001809bfu07sktk7	4jCbgl5Dmt3uOh8WRQfpPs	Bilal	60	{"neo soul"}	https://i.scdn.co/image/ab6761610000e5eb4765d45dd53df43a94d82fa9	311643	https://api.spotify.com/v1/artists/4jCbgl5Dmt3uOh8WRQfpPs?locale=*	2025-10-17 05:19:35.71	2025-10-17 05:26:15.975
cmgueg1ez000z09bfobywgzwl	3qBKjEOanahMxlRojwCzhI	Zacari	65	{}	https://i.scdn.co/image/ab6761610000e5eb02ae9b510bed2b616706e6a9	127345	https://api.spotify.com/v1/artists/3qBKjEOanahMxlRojwCzhI?locale=*	2025-10-17 05:19:35.709	2025-10-17 05:26:15.975
cmgueg1f7001i09bfl8q7aavp	3YQKmKGau1PzlVlkL1iodx	Twenty One Pilots	84	{}	https://i.scdn.co/image/ab6761610000e5eb61a7ea26d33ded218cd1e59d	25734015	https://api.spotify.com/v1/artists/3YQKmKGau1PzlVlkL1iodx?locale=*	2025-10-17 05:19:35.711	2025-10-17 05:26:15.976
cmhl23ccw000809a4wq189sgg	0oi7g8NUnlLh5tJvg2y5e3	Crazy Horse	57	{"roots rock","folk rock"}	https://i.scdn.co/image/0612393d6f3450fff4af1f4d44ff8bb80e0b3105	114979	https://api.spotify.com/v1/artists/0oi7g8NUnlLh5tJvg2y5e3?locale=*	2025-11-04 21:03:34.716	2025-11-13 23:31:16.021
cmgueg1fk002f09bficdllrbk	11pXvO7wYuzRWYONDOBd33	Danny Chung	80	{}	https://i.scdn.co/image/ab6761610000e5eb83c5ba4b9a6beb7856170a9f	55326	https://api.spotify.com/v1/artists/11pXvO7wYuzRWYONDOBd33?locale=*	2025-10-17 05:19:35.714	2025-11-02 21:41:32.314
cmgueg1ff001t09bfrcxbdr5i	1G9G7WwrXka3Z1r7aIDjI7	Outkast	73	{"southern hip hop","hip hop"}	https://i.scdn.co/image/ab6761610000e5eb0cb3f95b9f8f7337e135a925	3383887	https://api.spotify.com/v1/artists/1G9G7WwrXka3Z1r7aIDjI7?locale=*	2025-10-17 05:19:35.712	2025-11-02 21:41:32.312
cmgueg1fh002109bf10rkvd0k	2qk9voo8llSGYcZ6xrBzKx	Kings of Leon	76	{}	https://i.scdn.co/image/ab6761610000e5eb6fc940f2e99875ced9bafed0	5758485	https://api.spotify.com/v1/artists/2qk9voo8llSGYcZ6xrBzKx?locale=*	2025-10-17 05:19:35.713	2025-11-02 21:41:32.312
cmgueg1fm002m09bfue9errae	7n2Ycct7Beij7Dj7meI4X0	TWICE	83	{k-pop}	https://i.scdn.co/image/ab6761610000e5eb3d8820046fd455b38d644864	23352180	https://api.spotify.com/v1/artists/7n2Ycct7Beij7Dj7meI4X0?locale=*	2025-10-17 05:19:35.714	2025-11-02 21:41:32.315
cmgueg1fj002809bfjh53ncf0	0Wwji82sLA0Hcvtuak3omb	AUDREY NUNA	87	{}	https://i.scdn.co/image/ab6761610000e5eb2e9ac1a1188624174e9c86a3	512891	https://api.spotify.com/v1/artists/0Wwji82sLA0Hcvtuak3omb?locale=*	2025-10-17 05:19:35.713	2025-11-02 21:41:32.316
cmguebm8m000e09bftycrmzqh	59liBbbghYBWqX9dN68XYH	Stacy Epps	45	{"experimental hip hop"}	https://i.scdn.co/image/ab6761610000e5ebccae375d6d4f1911c78d70c1	5032	https://api.spotify.com/v1/artists/59liBbbghYBWqX9dN68XYH?locale=*	2025-10-17 05:16:09.4	2025-10-17 05:19:35.709
cmgueg1f4001909bfg4cxdr9o	7hJcb9fa4alzcOq3EaNPoG	Snoop Dogg	80	{g-funk,"west coast hip hop","gangster rap","hip hop","old school hip hop",rap}	https://i.scdn.co/image/ab6761610000e5ebc19a88576ebe6fcbb325c297	15608334	https://api.spotify.com/v1/artists/7hJcb9fa4alzcOq3EaNPoG?locale=*	2025-10-17 05:19:35.71	2025-10-17 05:19:35.71
cmgueg1fa001l09bfozw6ug0p	2QcZxAgcs2I1q7CtCkl6MI	Eason Chan	65	{cantopop,mandopop,c-pop,"taiwanese pop"}	https://i.scdn.co/image/ab6761610000e5eb438e5730e9e86121f329d2dd	3722983	https://api.spotify.com/v1/artists/2QcZxAgcs2I1q7CtCkl6MI?locale=*	2025-10-17 05:19:35.711	2025-10-17 05:19:35.711
cmhtqr1is000o09m2t8veqd5x	1ooV8YZC1KbpEcrmI8WH0F	Yebba	71	{}	https://i.scdn.co/image/ab6761610000e5ebc7c93edb239b99c22a84bdd9	779598	https://api.spotify.com/v1/artists/1ooV8YZC1KbpEcrmI8WH0F?locale=*	2025-11-10 22:56:00.578	2025-11-10 22:56:00.578
cmgueg1fe001s09bfcc7x21kv	4VHa48wXlsDA2vWfgIi7cX	Dody6	54	{"west coast hip hop"}	https://i.scdn.co/image/ab6761610000e5eb776340ade80830a0dda7d31a	23774	https://api.spotify.com/v1/artists/4VHa48wXlsDA2vWfgIi7cX?locale=*	2025-10-17 05:19:35.712	2025-10-17 05:26:15.974
cmguebm7z000b09bff7b1mw0s	2aoFQUeHD1U7pL098lRsDU	Madvillain	61	{"experimental hip hop","alternative hip hop","jazz rap"}	https://i.scdn.co/image/bc99e9cb1976fcecb929d819b3dfc6f6fabca500	791688	https://api.spotify.com/v1/artists/2aoFQUeHD1U7pL098lRsDU?locale=*	2025-10-17 05:16:09.4	2025-11-12 07:44:49.231
cmgueg1fh002009bfivzalsb9	2N4EYkIlG1kv25g6Wv8LGI	Killer Mike	58	{"southern hip hop","alternative hip hop"}	https://i.scdn.co/image/ab6761610000e5eb529dee5aaa5b6d45813f93d9	490620	https://api.spotify.com/v1/artists/2N4EYkIlG1kv25g6Wv8LGI?locale=*	2025-10-17 05:19:35.713	2025-10-17 05:26:15.978
cmgueg1fm002o09bf8lle89e0	02zPEtdzUWnPToEVLRiQ7e	Madison McFerrin	56	{"alternative r&b"}	https://i.scdn.co/image/ab6761610000e5eb71e7efe93f980f8bf7ffbf2f	112931	https://api.spotify.com/v1/artists/02zPEtdzUWnPToEVLRiQ7e?locale=*	2025-10-17 05:19:35.714	2025-10-17 05:26:15.981
cmgueg1fj002b09bf1vqdk694	0BJ2EjOqcfgFvlZXNKrNbE	Saja Boys	80	{}	https://i.scdn.co/image/ab6761610000e5eb3ea0cd016115b811fdcba1b1	2262025	https://api.spotify.com/v1/artists/0BJ2EjOqcfgFvlZXNKrNbE?locale=*	2025-10-17 05:19:35.713	2025-11-02 21:41:32.313
cmgueg1fl002h09bfbeio0mfq	2RYonYiVhhzBz82UFXOvEN	KEVIN WOO	80	{}	https://i.scdn.co/image/ab6761610000e5eb2c238c7c84d7355dff601087	126872	https://api.spotify.com/v1/artists/2RYonYiVhhzBz82UFXOvEN?locale=*	2025-10-17 05:19:35.714	2025-11-02 21:41:32.314
cmgueg1f6001h09bfhf4j3pcn	5lk4LfEWbYyP9nnE8v574Y	Sheryl Lee Ralph	45	{}	https://i.scdn.co/image/ab67616d0000b273e3abf9d8b2da7a0c452179a8	21549	https://api.spotify.com/v1/artists/5lk4LfEWbYyP9nnE8v574Y?locale=*	2025-10-17 05:19:35.711	2025-11-02 21:41:32.315
cmgueg1fi002709bf2cplm6cz	7c0XG5cIJTrrAgEC3ULPiq	Ty Dolla $ign	80	{"trap soul"}	https://i.scdn.co/image/ab6761610000e5ebdeccf223fe80d308aba91b64	7270855	https://api.spotify.com/v1/artists/7c0XG5cIJTrrAgEC3ULPiq?locale=*	2025-10-17 05:19:35.708	2025-10-17 05:26:15.971
cmhu65sfr000909pqzwp2ulo1	0dSxUQB8QwdBtb49kVMadW	Victoria Legrand	33	{"spoken word"}	\N	876	https://api.spotify.com/v1/artists/0dSxUQB8QwdBtb49kVMadW?locale=*	2025-11-11 06:07:22.882	2025-11-13 23:58:35.728
cmhvp2y4u000809e9a3jeurxb	1grN0519h2zYqpRtYbDZAl	Larry June	66	{}	https://i.scdn.co/image/ab6761610000e5eb1c0b980410ff1016569fb371	561611	https://api.spotify.com/v1/artists/1grN0519h2zYqpRtYbDZAl?locale=*	2025-11-12 07:44:49.231	2025-11-12 07:44:49.231
cmgueg1fk002g09bfmglisph0	13ubrt8QOOCPljQ2FL1Kca	A$AP Rocky	82	{rap}	https://i.scdn.co/image/ab6761610000e5eb5c58c41a506a0d6b32cc6cad	17337153	https://api.spotify.com/v1/artists/13ubrt8QOOCPljQ2FL1Kca?locale=*	2025-10-17 05:19:35.708	2025-11-02 21:41:32.315
cmgueg1fl002i09bf0jvymyzw	7wlFDEWiM5OoIAt8RSli8b	YoungBoy Never Broke Again	84	{}	https://i.scdn.co/image/ab6761610000e5eb776e469c846c205685141317	14837896	https://api.spotify.com/v1/artists/7wlFDEWiM5OoIAt8RSli8b?locale=*	2025-10-17 05:19:35.708	2025-10-17 05:26:15.971
cmhvp2y4u000709e98i7sxsr2	0eVyjRhzZKke2KFYTcDkeu	The Alchemist	72	{"alternative hip hop","jazz rap","experimental hip hop","boom bap"}	https://i.scdn.co/image/8a0d2c9a5bb08a3fd8e6ad457014022cb232525b	900203	https://api.spotify.com/v1/artists/0eVyjRhzZKke2KFYTcDkeu?locale=*	2025-11-12 07:44:49.231	2025-11-12 07:44:49.231
cmhvp2y4u000509e91amzbwqq	5pSUhgxq9FwDCRBDux7gS5	Yesterday's New Quintet	23	{"nu jazz"}	https://i.scdn.co/image/ab67616d0000b27331a7bbe07e0e0943d351db0c	30813	https://api.spotify.com/v1/artists/5pSUhgxq9FwDCRBDux7gS5?locale=*	2025-11-12 07:44:49.231	2025-11-12 07:44:49.231
cmgueg1fn002p09bfkrd9t049	53rBi3LpNcMJUTSANS6uYT	DAISY WORLD	42	{}	https://i.scdn.co/image/ab6761610000e5eb97ac2d7e5cfe1bbd170fa3c9	22842	https://api.spotify.com/v1/artists/53rBi3LpNcMJUTSANS6uYT?locale=*	2025-10-17 05:19:35.708	2025-11-02 21:41:32.316
cmgueg1fo002q09bf65urf3ph	68kEuyFKyqrdQQLLsmiatm	Vince Staples	65	{}	https://i.scdn.co/image/ab6761610000e5eb53054f8bc7e0153daefe12cc	2028631	https://api.spotify.com/v1/artists/68kEuyFKyqrdQQLLsmiatm?locale=*	2025-10-17 05:19:35.708	2025-10-17 05:19:35.708
cmhvp2y4u000409e911d1ocvq	4aKWmkWAKviFlyvHYPTNQY	Adrianne Lenker	73	{}	https://i.scdn.co/image/ab6761610000e5eb5a7d5278cf9deda53119028c	1471294	https://api.spotify.com/v1/artists/4aKWmkWAKviFlyvHYPTNQY?locale=*	2025-11-12 07:44:49.231	2025-11-12 07:44:49.231
cmgueom9a000509d0hivf8lah	6w71vXwHI2Oz6I5OO41tRM	LaToiya Williams	50	{}	https://i.scdn.co/image/ab6761610000e5ebf4277424daabbe8813af3010	54768	https://api.spotify.com/v1/artists/6w71vXwHI2Oz6I5OO41tRM?locale=*	2025-10-17 05:26:15.971	2025-10-17 05:26:15.971
cmgueom9g000a09d095jdmfea	7J5UWTbsUFjoSQZQCQCqbQ	Siete7x	52	{}	https://i.scdn.co/image/ab6761610000e5eb89a26da3bb44132ffe0ed0c4	6031	https://api.spotify.com/v1/artists/7J5UWTbsUFjoSQZQCQCqbQ?locale=*	2025-10-17 05:26:15.973	2025-10-17 05:26:15.973
cmgueoma4000n09d03aq8lbd1	6W9RUw7xnNRYtgh8dimg7L	Ronald Isley	50	{"quiet storm"}	https://i.scdn.co/image/804728a22676731ced5824cf599510d29f363d63	207596	https://api.spotify.com/v1/artists/6W9RUw7xnNRYtgh8dimg7L?locale=*	2025-10-17 05:26:15.975	2025-10-17 05:26:15.975
cmgueomal001b09d01jo0qhyy	0maicLMFF0aeHwJlQgZrNa	Djerv	49	{"norsk rock"}	https://i.scdn.co/image/ab6761610000e5eb1db44f1255ac6f7474870471	36137	https://api.spotify.com/v1/artists/0maicLMFF0aeHwJlQgZrNa?locale=*	2025-10-17 05:26:15.976	2025-10-17 05:26:15.976
cmhi8kgf0000109cuwnd0p6fv	0SwO7SWeDHJijQ3XNS7xEE	MGMT	73	{indie}	https://i.scdn.co/image/ab6761610000e5eb9dccdc8f4087cbe2bdedc9d3	3572246	https://api.spotify.com/v1/artists/0SwO7SWeDHJijQ3XNS7xEE?locale=*	2025-11-02 21:41:32.312	2025-11-02 21:41:32.312
cmhi8kgfn000909cuhppydw3s	41X1TR6hrK8Q2ZCpp2EqCz	bbno$	78	{}	https://i.scdn.co/image/ab6761610000e5ebe7c585e9ecd65c76b7bf91ac	2736309	https://api.spotify.com/v1/artists/41X1TR6hrK8Q2ZCpp2EqCz?locale=*	2025-11-02 21:41:32.313	2025-11-02 21:41:32.313
cmhi8kgfs000e09cupxj268hy	4gOc8TsQed9eqnqJct2c5v	K/DA	61	{k-pop}	https://i.scdn.co/image/ab6761610000e5ebdc1dc943555dfa1ee2a107e5	2214126	https://api.spotify.com/v1/artists/4gOc8TsQed9eqnqJct2c5v?locale=*	2025-11-02 21:41:32.313	2025-11-02 21:41:32.313
cmgueomap002009d0n48knlck	79Pqjevn76nsm1KiEgWuyS	Eastside Boyz	39	{crunk,"miami bass"}	https://i.scdn.co/image/ab6761610000e5ebfbdc30e390bb578c7d73aa9c	29408	https://api.spotify.com/v1/artists/79Pqjevn76nsm1KiEgWuyS?locale=*	2025-10-17 05:26:15.979	2025-11-02 21:41:32.315
cmgueomao001l09d0hybw9ooh	50DchbKTiJU56SYmIRSJCI	Hitta J3	54	{}	https://i.scdn.co/image/ab6761610000e5eb5282a390867db0e5698c7138	17680	https://api.spotify.com/v1/artists/50DchbKTiJU56SYmIRSJCI?locale=*	2025-10-17 05:26:15.977	2025-11-10 22:34:57.381
cmgv96n460000095jswywr4dl	2Jv5eshHtLycR6R8KQCdc4	Grizzly Bear	54	{indie,"baroque pop","indie rock"}	https://i.scdn.co/image/ab6761610000e5ebd8cce56443e12b12abd46344	859498	https://api.spotify.com/v1/artists/2Jv5eshHtLycR6R8KQCdc4?locale=*	2025-10-17 19:40:05.351	2025-11-14 03:07:49.557
cmhvp2y5v000e09e9t7hwkk8r	0Y4inQK6OespitzD6ijMwb	Freddie Gibbs	69	{"jazz rap","alternative hip hop"}	https://i.scdn.co/image/ab6761610000e5eb499def7bd0369aa26a22273c	1483888	https://api.spotify.com/v1/artists/0Y4inQK6OespitzD6ijMwb?locale=*	2025-11-12 07:44:49.231	2025-11-12 07:44:49.231
cmgueom9g000909d07w5b06mg	6cUpFVxDYWed9WxtC4QgC5	Wallie the Sensei	55	{}	https://i.scdn.co/image/ab6761610000e5ebd0fd2ed0a7f0a93b06710527	45873	https://api.spotify.com/v1/artists/6cUpFVxDYWed9WxtC4QgC5?locale=*	2025-10-17 05:26:15.973	2025-10-17 05:26:15.973
cmgueoma4000m09d0c671cjdz	5ooSG9S0glqP5ZrqqaHBvT	James Fauntleroy	52	{}	https://i.scdn.co/image/ab6761610000e5ebe48a7f38c0aed50db51b3fbe	34754	https://api.spotify.com/v1/artists/5ooSG9S0glqP5ZrqqaHBvT?locale=*	2025-10-17 05:26:15.975	2025-10-17 05:26:15.975
cmhi8kgf0000209cukan6g5su	0lEssBAxQl2In4RpaB1C2Y	Talib Kweli	52	{"east coast hip hop"}	https://i.scdn.co/image/ab6761610000e5ebaa21eb7ae46564e77e8ec4bf	640289	https://api.spotify.com/v1/artists/0lEssBAxQl2In4RpaB1C2Y?locale=*	2025-11-02 21:41:32.312	2025-11-02 21:41:32.312
cmhi8kgfn000709cuu6bi87f0	54KCNI7URCrG6yjQK3Ukow	Susanne Sundfør	52	{"norwegian pop","art pop"}	https://i.scdn.co/image/ab6761610000e5ebf0557a17909c68a926d21186	250066	https://api.spotify.com/v1/artists/54KCNI7URCrG6yjQK3Ukow?locale=*	2025-11-02 21:41:32.313	2025-11-02 21:41:32.313
cmhi8kgft000h09cuy432i93c	1o2NpYGqHiCq7FoiYdyd1x	Bea Miller	62	{}	https://i.scdn.co/image/ab6761610000e5ebdaaf5f75751b6379c108993c	3072490	https://api.spotify.com/v1/artists/1o2NpYGqHiCq7FoiYdyd1x?locale=*	2025-11-02 21:41:32.313	2025-11-02 21:41:32.313
cmhi8kggb001809cu5dw9m74s	3tVQdUvClmAT7URs9V3rsp	Wizkid	80	{afrobeats,afrobeat,afropop,azonto,afroswing,"afro r&b",afropiano}	https://i.scdn.co/image/ab6761610000e5ebe6ef803356b45ee5a9fa7a8a	9459653	https://api.spotify.com/v1/artists/3tVQdUvClmAT7URs9V3rsp?locale=*	2025-11-02 21:41:32.315	2025-11-02 21:41:32.315
cmgueomap001s09d06x6n10sb	3KFSIyUS34wLYZ5MdU27Cc	Slimm Calhoun	28	{"southern hip hop"}	https://i.scdn.co/image/ab67616d0000b273c6c26f86e3c09364ae3e76e1	13265	https://api.spotify.com/v1/artists/3KFSIyUS34wLYZ5MdU27Cc?locale=*	2025-10-17 05:26:15.978	2025-11-02 21:41:32.315
cmgv96n4a0003095jg0cgxdxm	7Ln80lUS6He07XvHI8qqHH	Arctic Monkeys	85	{indie,"garage rock"}	https://i.scdn.co/image/ab6761610000e5eb7da39dea0a72f581535fb11f	32199522	https://api.spotify.com/v1/artists/7Ln80lUS6He07XvHI8qqHH?locale=*	2025-10-17 19:40:05.351	2025-11-14 03:07:49.557
cmhvp2y5z000g09e9s8oinepy	3nnQpaTvKb5jCQabZefACI	Jeff Buckley	73	{}	https://i.scdn.co/image/67779606c7f151618a28f62b1d24fb514d39dacf	2310418	https://api.spotify.com/v1/artists/3nnQpaTvKb5jCQabZefACI?locale=*	2025-11-12 07:44:49.231	2025-11-12 07:44:49.231
cmgueom9g000b09d0brt67h84	757aE44tKEUQEqRuT6GnEB	Roddy Ricch	74	{"melodic rap"}	https://i.scdn.co/image/ab6761610000e5eb88d7900663b237167c4be332	11816421	https://api.spotify.com/v1/artists/757aE44tKEUQEqRuT6GnEB?locale=*	2025-10-17 05:26:15.973	2025-10-17 05:26:15.973
cmgueomag000z09d0i9cot78c	51Blml2LZPmy7TTiAg47vQ	U2	75	{rock}	https://i.scdn.co/image/ab6761610000e5ebe62be215d2ee31bcd97edaba	13566907	https://api.spotify.com/v1/artists/51Blml2LZPmy7TTiAg47vQ?locale=*	2025-10-17 05:26:15.975	2025-10-17 05:26:15.975
cmhi8kgfm000609cuoojlt8p8	63MQldklfxkjYDoUE4Tppz	M83	70	{}	https://i.scdn.co/image/ab6761610000e5eb961ef259d6d8101edd2f80c0	2611755	https://api.spotify.com/v1/artists/63MQldklfxkjYDoUE4Tppz?locale=*	2025-11-02 21:41:32.312	2025-11-02 21:41:32.312
cmhi8kgg8001209cup5o3s54t	1AHswQqsDNmu1xaE8KpBne	Cobrah	56	{"ballroom vogue",hyperpop}	https://i.scdn.co/image/ab6761610000e5ebde3de14c12807415634467b5	219197	https://api.spotify.com/v1/artists/1AHswQqsDNmu1xaE8KpBne?locale=*	2025-11-02 21:41:32.314	2025-11-02 21:41:32.314
cmgueomaq002109d0d4mw8chj	3aIJeYpvFun8x3jQabKjaf	Mello	19	{}	https://i.scdn.co/image/ab6761610000e5ebcfea50c14bdfa840549c70b0	114	https://api.spotify.com/v1/artists/3aIJeYpvFun8x3jQabKjaf?locale=*	2025-10-17 05:26:15.979	2025-11-02 21:41:32.315
cmgueomal001c09d0ffjp1ir4	2dIgFjalVxs4ThymZ67YCE	Stray Kids	84	{k-pop,"noise music"}	https://i.scdn.co/image/ab6761610000e5ebf9887d2c9288f0e50a3fd69f	21039602	https://api.spotify.com/v1/artists/2dIgFjalVxs4ThymZ67YCE?locale=*	2025-10-17 05:26:15.976	2025-11-02 21:41:32.312
cmgueomao001m09d0mblof5rr	1q2nUylEqrRJkiDkXa39Mw	YoungThreat	47	{"west coast hip hop"}	https://i.scdn.co/image/ab67616d0000b2739aee1eced1a7ca991753f308	17081	https://api.spotify.com/v1/artists/1q2nUylEqrRJkiDkXa39Mw?locale=*	2025-10-17 05:26:15.977	2025-11-10 22:34:57.383
cmgv96n4b0005095j2ehouzbd	2ApaG60P4r0yhBoDCGD8YG	Elliott Smith	65	{singer-songwriter}	https://i.scdn.co/image/ab6761610000e5eb079739b801ab3f105866b76f	1354369	https://api.spotify.com/v1/artists/2ApaG60P4r0yhBoDCGD8YG?locale=*	2025-10-17 19:40:05.351	2025-11-14 03:07:49.557
cmhvp2y61000i09e9a7ywnj2r	3P1ULKxhVEpywj0hogWT44	Count Bass D	46	{"jazz rap"}	https://i.scdn.co/image/ab6761610000e5eb70084759cedab0336216c49e	44023	https://api.spotify.com/v1/artists/3P1ULKxhVEpywj0hogWT44?locale=*	2025-11-12 07:44:49.232	2025-11-12 07:44:49.232
cmgueomac000s09d0mzqyye48	6vHBuUxrcpn1do5UaEJ7g6	Domo Genesis	53	{}	https://i.scdn.co/image/ab6761610000e5eb326a61a99773406cc8a6b0dd	384108	https://api.spotify.com/v1/artists/6vHBuUxrcpn1do5UaEJ7g6?locale=*	2025-10-17 05:26:15.972	2025-10-17 05:26:15.972
cmhi8kgfn000809cul9nut3bn	2YOYua8FpudSEiB9s88IgQ	Yung Gravy	66	{}	https://i.scdn.co/image/ab6761610000e5eb19db287e62460bc04d54e173	1758400	https://api.spotify.com/v1/artists/2YOYua8FpudSEiB9s88IgQ?locale=*	2025-11-02 21:41:32.313	2025-11-02 21:41:32.313
cmhi8kgft000f09cujy1fo692	2AfmfGFbe0A0WsTYm0SDTx	i-dle	69	{k-pop}	https://i.scdn.co/image/ab6761610000e5eb732a090e736faef27779d24e	10994240	https://api.spotify.com/v1/artists/2AfmfGFbe0A0WsTYm0SDTx?locale=*	2025-11-02 21:41:32.313	2025-11-02 21:41:32.313
cmhi8kggc001d09cuw46f8q6f	2ju2ZxMe9yBOnt1MkWo32t	Jennifer Holliday	30	{}	https://i.scdn.co/image/ab6761610000e5ebfce6c1e208043e91b3f9cb25	47074	https://api.spotify.com/v1/artists/2ju2ZxMe9yBOnt1MkWo32t?locale=*	2025-11-02 21:41:32.315	2025-11-02 21:41:32.315
cmhi8kggq002709cufo28hl56	28i3mntNBlXpjstb1nHhkJ	Khujo Goodie	33	{"southern hip hop",crunk}	https://i.scdn.co/image/ab6761610000e5ebd0fc3569c987b6874fafd584	5899	https://api.spotify.com/v1/artists/28i3mntNBlXpjstb1nHhkJ?locale=*	2025-11-02 21:41:32.316	2025-11-02 21:41:32.316
cmgv96n490001095j04525e4m	3jOstUTkEu2JkjvRdBA5Gu	Weezer	73	{"alternative rock"}	https://i.scdn.co/image/ab6761610000e5eb3cd35451daa1b690cfbbb2d4	4626242	https://api.spotify.com/v1/artists/3jOstUTkEu2JkjvRdBA5Gu?locale=*	2025-10-17 19:40:05.351	2025-11-14 03:07:49.557
cmhvp2y61000j09e98eu5uy8s	3eqjTLE0HfPfh78zjh6TqT	Bruce Springsteen	78	{}	https://i.scdn.co/image/ab6761610000e5eb81df2fa2f937029ec986bbb8	7351865	https://api.spotify.com/v1/artists/3eqjTLE0HfPfh78zjh6TqT?locale=*	2025-11-12 07:44:49.231	2025-11-12 07:44:49.231
cmgueomah001009d076qpet8k	45gHcnDnMC15sgx3VL7ROG	42 Dugg	67	{}	https://i.scdn.co/image/ab6761610000e5eb40c29d16a1bc236c8c67bb14	1577037	https://api.spotify.com/v1/artists/45gHcnDnMC15sgx3VL7ROG?locale=*	2025-10-17 05:26:15.973	2025-10-17 05:26:15.973
cmgueomap001t09d0kmnbl7ws	2HY3VFjedRaBf9RepUUT9J	C-Bone	21	{}	\N	161	https://api.spotify.com/v1/artists/2HY3VFjedRaBf9RepUUT9J?locale=*	2025-10-17 05:26:15.978	2025-10-17 05:26:15.978
cmhi8kgfo000a09cu8iv9mqn0	2IDLDx25HU1nQMKde4n61a	Rich Brian	66	{"indonesian hip hop"}	https://i.scdn.co/image/ab6761610000e5ebc13929d20a265e45fadadbc9	2145686	https://api.spotify.com/v1/artists/2IDLDx25HU1nQMKde4n61a?locale=*	2025-11-02 21:41:32.313	2025-11-02 21:41:32.313
cmhi8kgft000g09cuo30tfqod	7qd6KGoABHifvXKeFNe2Yb	Wolftyla	50	{}	https://i.scdn.co/image/ab6761610000e5ebd5429f094c8ffd3fed538680	66512	https://api.spotify.com/v1/artists/7qd6KGoABHifvXKeFNe2Yb?locale=*	2025-11-02 21:41:32.313	2025-11-02 21:41:32.313
cmhi8kgg9001309cu412y5sf0	6XyY86QOPPrYVGvF9ch6wz	Linkin Park	88	{"nu metal","rap metal",rock,"alternative metal"}	https://i.scdn.co/image/ab6761610000e5eb527d95dabbe8b8b527e8136f	31819030	https://api.spotify.com/v1/artists/6XyY86QOPPrYVGvF9ch6wz?locale=*	2025-11-02 21:41:32.314	2025-11-02 21:41:32.314
cmhi8kggc001e09cu03nbtbm7	5KLD26mHpJBYyAr9pKTwl7	Loretta Devine	18	{musicals}	https://i.scdn.co/image/ab67616d0000b2738511a7086180a522338f1233	640	https://api.spotify.com/v1/artists/5KLD26mHpJBYyAr9pKTwl7?locale=*	2025-11-02 21:41:32.315	2025-11-02 21:41:32.315
cmhi8kggk001r09cuqr5e2mlk	53XhwfbYqKCa1cC15pYq2q	Imagine Dragons	85	{}	https://i.scdn.co/image/ab6761610000e5ebab47d8dae2b24f5afe7f9d38	58383772	https://api.spotify.com/v1/artists/53XhwfbYqKCa1cC15pYq2q?locale=*	2025-11-02 21:41:32.315	2025-11-02 21:41:32.315
cmgueoman001g09d0x7q61okv	6xBZgSMsnKVmaAxzWEwMSD	Mike Shinoda	54	{}	https://i.scdn.co/image/ab6761610000e5eb3c3f2fac45447be072333dbd	604155	https://api.spotify.com/v1/artists/6xBZgSMsnKVmaAxzWEwMSD?locale=*	2025-10-17 05:26:15.977	2025-11-02 21:41:32.316
cmhi8kggp002109cur0wqaq8h	2zNwmWs6QK0LoaIMt8rXfZ	Stuck In The Middle	1	{}	https://i.scdn.co/image/ab6761610000e5ebadac56cc3659cd2c5cd9c81b	852	https://api.spotify.com/v1/artists/2zNwmWs6QK0LoaIMt8rXfZ?locale=*	2025-11-02 21:41:32.316	2025-11-02 21:41:32.316
cmgv96n4a0002095jftdq97ph	1yAwtBaoHLEDWAnWR87hBT	Modest Mouse	63	{"indie rock",indie,"alternative rock"}	https://i.scdn.co/image/ab6761610000e5eb39b413eb76d2ae87496d76b8	1574579	https://api.spotify.com/v1/artists/1yAwtBaoHLEDWAnWR87hBT?locale=*	2025-10-17 19:40:05.351	2025-11-14 03:07:49.557
cmgueomap001w09d0qzdersdl	3nFkdlSjzX9mRTtwJOzDYB	JAY-Z	82	{"hip hop","east coast hip hop",rap}	https://i.scdn.co/image/ab6761610000e5ebc75afcd5a9027f60eaebb5e4	10327818	https://api.spotify.com/v1/artists/3nFkdlSjzX9mRTtwJOzDYB?locale=*	2025-10-17 05:26:15.979	2025-10-17 05:26:15.979
cmhi8kgg9001409cu6t1mq52b	7jVv8c5Fj3E9VhNjxT4snq	Lil Nas X	71	{}	https://i.scdn.co/image/ab6761610000e5eb3758a33e782b46bd7f174e1d	12309639	https://api.spotify.com/v1/artists/7jVv8c5Fj3E9VhNjxT4snq?locale=*	2025-11-02 21:41:32.314	2025-11-02 21:41:32.314
cmhi8kggq002609cu33m9ktiz	6hk7Yq1DU9QcCCrz9uc0Ti	Kimbra	69	{}	https://i.scdn.co/image/ab6761610000e5eb9578fe81e368c0aa6bd71544	491463	https://api.spotify.com/v1/artists/6hk7Yq1DU9QcCCrz9uc0Ti?locale=*	2025-11-02 21:41:32.316	2025-11-02 21:41:32.316
cmgv96n4a0004095jq6njs8mh	4Z8W4fKeB5YxbusRsdQVPb	Radiohead	86	{"art rock","alternative rock"}	https://i.scdn.co/image/ab6761610000e5eb4104fbd80f1f795728abbd59	13967907	https://api.spotify.com/v1/artists/4Z8W4fKeB5YxbusRsdQVPb?locale=*	2025-10-17 19:40:05.351	2025-11-14 03:07:49.557
cmgueomaj001609d09bpizehe	5y8tKLUfMvliMe8IKamR32	d4vd	79	{}	https://i.scdn.co/image/ab6761610000e5ebee632cde061121a5fe48c1d6	4706226	https://api.spotify.com/v1/artists/5y8tKLUfMvliMe8IKamR32?locale=*	2025-10-17 05:26:15.976	2025-11-12 07:44:49.231
cmhi8kgg5000v09cuuvypv1vw	6v8FB84lnmJs434UJf2Mrm	Neil Young	70	{"classic rock","folk rock",singer-songwriter,"roots rock"}	https://i.scdn.co/image/ab6761610000e5ebbae8276dffd864ebac759b76	3350799	https://api.spotify.com/v1/artists/6v8FB84lnmJs434UJf2Mrm?locale=*	2025-11-02 21:41:32.312	2025-11-13 23:31:16.021
cmgueomak001909d075wemryp	0Ye4nfYAA91T1X56gnlXAA	Mako	57	{}	https://i.scdn.co/image/ab6761610000e5eb113ef0595b700ecc20d080d7	129749	https://api.spotify.com/v1/artists/0Ye4nfYAA91T1X56gnlXAA?locale=*	2025-10-17 05:26:15.976	2025-10-17 05:26:15.976
cmhi8kggb001709cu3zcvbtza	3TVXtAsR1Inumwj472S9r4	Drake	95	{rap}	https://i.scdn.co/image/ab6761610000e5eb4293385d324db8558179afd9	103126025	https://api.spotify.com/v1/artists/3TVXtAsR1Inumwj472S9r4?locale=*	2025-11-02 21:41:32.315	2025-11-02 21:41:32.315
cmhi8kggp002409cul7i27h9x	2AsusXITU8P25dlRNhcAbG	Gotye	69	{}	https://i.scdn.co/image/ab6761610000e5eb45c53413a4f0198251481b0e	2257498	https://api.spotify.com/v1/artists/2AsusXITU8P25dlRNhcAbG?locale=*	2025-11-02 21:41:32.316	2025-11-02 21:41:32.316
cmgueomak001a09d0eitm5gdt	4lDBihdpMlOalxy1jkUbPl	Grey	62	{}	https://i.scdn.co/image/ab6761610000e5eb6f0ae12d361fa6a480cbf5a0	152717	https://api.spotify.com/v1/artists/4lDBihdpMlOalxy1jkUbPl?locale=*	2025-10-17 05:26:15.976	2025-10-17 05:26:15.976
cmhi8kggb001909cuxfmieq3v	6TK7fjRPdy2GW2pJzNF23L	Kyla	69	{}	https://i.scdn.co/image/ab67616d0000b27357a84c5fd0edb2b290e3d37e	15242	https://api.spotify.com/v1/artists/6TK7fjRPdy2GW2pJzNF23L?locale=*	2025-11-02 21:41:32.315	2025-11-02 21:41:32.315
cmgueomap001z09d05cfk6doy	7sfl4Xt5KmfyDs2T3SVSMK	Lil Jon	73	{crunk}	https://i.scdn.co/image/ab6761610000e5ebf893feb44e74c8b4c15ecc95	1688691	https://api.spotify.com/v1/artists/7sfl4Xt5KmfyDs2T3SVSMK?locale=*	2025-10-17 05:26:15.979	2025-11-02 21:41:32.315
cmgueomam001d09d066vjcow3	3qsKSpcV3ncke3hw52JSMB	Young Miko	75	{"trap latino"}	https://i.scdn.co/image/ab6761610000e5ebdad22bae6da453082af63719	4741770	https://api.spotify.com/v1/artists/3qsKSpcV3ncke3hw52JSMB?locale=*	2025-10-17 05:26:15.977	2025-11-02 21:41:32.312
cmhi8kggq002509cuvqbson16	22WZ7M8sxp5THdruNY3gXt	The Doors	71	{"psychedelic rock","classic rock","acid rock"}	https://i.scdn.co/image/ab6761610000e5eb440959e022afc20e819050bd	8856637	https://api.spotify.com/v1/artists/22WZ7M8sxp5THdruNY3gXt?locale=*	2025-11-02 21:41:32.316	2025-11-02 21:41:32.316
cmgueomao001n09d0jan4ab4u	27OdVby2oeFjM1C5XvC3hC	Peysoh	56	{}	https://i.scdn.co/image/ab6761610000e5ebec3c027b5f459426b7b8b30b	227173	https://api.spotify.com/v1/artists/27OdVby2oeFjM1C5XvC3hC?locale=*	2025-10-17 05:26:15.977	2025-11-10 22:34:57.382
cmgueomao001r09d05bf2fpd7	7IfculRW2WXyzNQ8djX8WX	Erykah Badu	66	{"neo soul",r&b}	https://i.scdn.co/image/ab6761610000e5ebfb1bc9e7ca44d473641b7842	3228786	https://api.spotify.com/v1/artists/7IfculRW2WXyzNQ8djX8WX?locale=*	2025-10-17 05:26:15.978	2025-10-17 05:26:15.978
cmgueomam001f09d0orun2nxu	74NBPbyyftqJ4SpDZ4c1Ed	Tom Morello	63	{}	https://i.scdn.co/image/ab6761610000e5eba824aca6e278acca89bc406b	237831	https://api.spotify.com/v1/artists/74NBPbyyftqJ4SpDZ4c1Ed?locale=*	2025-10-17 05:26:15.977	2025-11-02 21:41:32.312
cmhi8kggq002809cu7o5vth0v	1S8wMSqZTtMPWdwEnqCci0	4FRNT	31	{}	https://i.scdn.co/image/ab67616d0000b273d367b94deb6f385f1560b0e6	666	https://api.spotify.com/v1/artists/1S8wMSqZTtMPWdwEnqCci0?locale=*	2025-11-02 21:41:32.316	2025-11-02 21:41:32.316
cmgueoman001h09d0fiebm03i	2j5MUrKK6wSLdUxy2ijqHC	Emily Armstrong	46	{}	https://i.scdn.co/image/ab6761610000e5eb378bf5dde6323d0022688a4a	10827	https://api.spotify.com/v1/artists/2j5MUrKK6wSLdUxy2ijqHC?locale=*	2025-10-17 05:26:15.977	2025-10-17 05:26:15.977
cmgueomap001u09d021vunws7	4Ke2z4dbgcI5RImyE1n2Pa	TMO	21	{}	\N	23	https://api.spotify.com/v1/artists/4Ke2z4dbgcI5RImyE1n2Pa?locale=*	2025-10-17 05:26:15.978	2025-10-17 05:26:15.978
cmhi8kggn001x09cu58whq18p	5K4W6rqBFWDnAN6FQUkS6x	Kanye West	89	{rap}	https://i.scdn.co/image/ab6761610000e5eb6e835a500e791bf9c27a422a	31059657	https://api.spotify.com/v1/artists/5K4W6rqBFWDnAN6FQUkS6x?locale=*	2025-11-02 21:41:32.312	2025-11-02 21:41:32.312
cmgueomat002409d0ujpi82kj	6NL31G53xThQXkFs7lDpL5	Rapsody	50	{}	https://i.scdn.co/image/ab6761610000e5eb8b0de5dd3b01cc6774fde591	301823	https://api.spotify.com/v1/artists/6NL31G53xThQXkFs7lDpL5?locale=*	2025-10-17 05:26:15.979	2025-10-17 05:26:15.979
cmgueomav002k09d0i1pqgpy9	0RM1II8zWIoFb32PXO1RaR	Jokers	57	{}	https://i.scdn.co/image/ab67616d0000b273bd60df5b770f7975d8aa1031	7371	https://api.spotify.com/v1/artists/0RM1II8zWIoFb32PXO1RaR?locale=*	2025-10-17 05:26:15.981	2025-10-17 05:26:15.981
cmgueg1f9001k09bf68wup7p2	0zCrrgklotTrkkJDNUAury	ZAND	48	{}	https://i.scdn.co/image/ab6761610000e5eb37762038cb360400e4025489	79671	https://api.spotify.com/v1/artists/0zCrrgklotTrkkJDNUAury?locale=*	2025-10-17 05:19:35.711	2025-10-17 05:19:35.711
cmgueg1fb001n09bf9lvs6j8x	2ExGrw6XpbtUAJHTLtUXUD	Stefflon Don	63	{dancehall}	https://i.scdn.co/image/ab6761610000e5ebb3c6751ef7b8d174d5f79b4c	1205817	https://api.spotify.com/v1/artists/2ExGrw6XpbtUAJHTLtUXUD?locale=*	2025-10-17 05:19:35.711	2025-10-17 05:19:35.711
cmgueg1fh002309bf52tqfvuh	2GVBp7QyHckoOg7rYkLvrA	George Clinton	53	{funk}	https://i.scdn.co/image/2a3706fcfe486df7dc54b484c8a92d45f0e84997	496494	https://api.spotify.com/v1/artists/2GVBp7QyHckoOg7rYkLvrA?locale=*	2025-10-17 05:19:35.713	2025-10-17 05:26:15.974
cmgueg1f5001c09bf9i9ax5sa	57nPqD7z62gDdq37US9XJR	Arcane	77	{}	https://i.scdn.co/image/ab6761610000e5eba056b2ecc1a70ab57cdcc10b	777360	https://api.spotify.com/v1/artists/57nPqD7z62gDdq37US9XJR?locale=*	2025-10-17 05:19:35.71	2025-11-12 07:44:49.231
cmgueg1fm002n09bfbee3ddeq	0qDZ7wym9Vg843lDKkzmoR	Marcelo Zarvos	60	{}	https://i.scdn.co/image/5f49eaf662b1edc77396a2cdbc549c864e89092e	24012	https://api.spotify.com/v1/artists/0qDZ7wym9Vg843lDKkzmoR?locale=*	2025-10-17 05:19:35.714	2025-10-17 05:26:15.98
cmgueg1fj002e09bftmzj2ogc	5bXNU0MAF2HSqyFPhYtscH	Neckwav	80	{}	https://i.scdn.co/image/ab6761610000e5ebbd3e862aa0dd980b2af914a2	114954	https://api.spotify.com/v1/artists/5bXNU0MAF2HSqyFPhYtscH?locale=*	2025-10-17 05:19:35.714	2025-11-02 21:41:32.314
cmgueg1eo000s09bfmq8yga42	2RdwBSPQiwcmiDo9kixcl8	Pharrell Williams	79	{}	https://i.scdn.co/image/ab6761610000e5ebf0789cd783c20985ec3deb4e	5317865	https://api.spotify.com/v1/artists/2RdwBSPQiwcmiDo9kixcl8?locale=*	2025-10-17 05:19:35.707	2025-11-02 21:41:32.315
\.


--
-- Data for Name: created_playlists; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.created_playlists (id, "userId", "playlistName", description, "isPublic", collaborative, "spotifyPlaylistId", "createdAt", "updatedAt") FROM stdin;
cmhvqcgqm0008095tdchzoqle	cmgr3a66v000009y5aqonmvox	Testing DB Add	We out here	t	f	5SxEMaq9Pwa4NPDXAC42vr	2025-11-12 08:20:12.858	2025-11-12 08:20:12.858
cmhvqhibh000a095tgn4fzivu	cmgr3a66v000009y5aqonmvox	test db 2	testing	t	f	2wnch93aMBwGCc0lA4bp5i	2025-11-12 08:24:08.189	2025-11-12 08:24:08.189
cmhwspbly000109gu8ojelb48	cmhhi34q8000009u03f5e42fs	Hey Miss Parker	Tyler remix	t	f	7FQsSV1NbjShUCgz07JWAX	2025-11-13 02:13:58.149	2025-11-13 02:13:58.149
cmhy1q3k5001409ehc7n7q353	cmhhi34q8000009u03f5e42fs	Indie All Timers	Some of the best of the best	t	f	2lp50OkBChCvr48dJ4m3fN	2025-11-13 23:14:17.093	2025-11-13 23:14:17.093
cmhy1wpxz001g09eh0ho73tpe	cmhhi34q8000009u03f5e42fs	Small oldies	Oh the times they are a changin	t	f	0oMkOubn5lOF4yZxm7W6c4	2025-11-13 23:19:26.039	2025-11-13 23:19:26.039
cmhy39n61001u09ehpvb810nd	cmhhi34q8000009u03f5e42fs	Test 4	testing images	t	f	27d0lRil9i0YI9NyF0t4ra	2025-11-13 23:57:28.585	2025-11-13 23:57:28.585
\.


--
-- Data for Name: listening_history; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.listening_history (id, "userId", "trackId", "playedAt", "msPlayed", context) FROM stdin;
\.


--
-- Data for Name: playlist_entries; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.playlist_entries (id, "trackId", "playlistHistoryId", "createdPlaylistId", "addedAt", "position", "addedBy") FROM stdin;
\.


--
-- Data for Name: playlist_history; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.playlist_history (id, "userId", "spotifyPlaylistId", "playlistName", description, "snapshotId", "isPublic", collaborative, "followerCount", "capturedAt") FROM stdin;
\.


--
-- Data for Name: track_artists; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.track_artists (id, "trackId", "artistId", "order") FROM stdin;
\.


--
-- Data for Name: tracks; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.tracks (id, "spotifyId", name, popularity, "durationMs", "discNumber", "trackNumber", explicit, "isPlayable", "previewUrl", "isLocal", isrc, ean, upc, "albumId", "createdAt", "updatedAt") FROM stdin;
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.users (id, email, name, image, password, "createdAt", "updatedAt", "spotifyId", "spotifyAccessToken", "spotifyRefreshToken", "spotifyTokenExpiry", "spotifyScopes") FROM stdin;
cmhhi34q8000009u03f5e42fs	regroove.fm@gmail.com	Re Groove	https://i.scdn.co/image/ab6775700000ee8589d72d1928da35e55eddcfb3	\N	2025-11-02 09:20:14.001	2025-11-14 02:42:54.141	31f6f6d7iovpo5mj4y4fxd4lyqjq	BQD_aFDzgt_b6h4GIo40A1aac52rVjo68SaQEz4mC6Aod4xcy5M3owSYH7QSgq_bFAIvdQC-G9t1TpS4agp6ihb18OPdVxyxZQNmy9AMqmgL39xCNHn6LGpVC7OJYo-MCdiHY8uIwmGT93zL2fm2cPmabMgBtJWR12JN8Ly2ksj3gfolf8DLmOvU-SoeHnSnDDxRp_maVm-SCnrDInGG2SkkaERhO-MHdKnWg5QYT1zHLgPYq6Qt2y7RPbTXpF2-elX6E8WBzVafnQqqHoz2mQqccovh15dS8oHlIGpW_LJ4QKYr7tJmFXuhnE3XeZI	AQBeSNOx975b-Az_85d8fx0-YX-tRk5uvDW379Z7DcOlUXmWv9BdNzukvlOFZ5IEOfnvAJcycAnI0WbEwjSNWlj16lFr66wXWHwKgSAOjQofRtoPnsDeb9SvsGYg5m72-xA	2025-11-14 03:42:54.138	{user-read-email,playlist-read-private,playlist-read-collaborative,playlist-modify-private,playlist-modify-public}
cmgr3a66v000009y5aqonmvox	mwbauer@ucsc.edu	Max Bauer	\N	\N	2025-10-14 21:43:47.671	2025-11-13 21:49:16.879	thevanbandals	BQB-FU0bQAR9TDDWZ1PsVXXzQF2z-1JHiXJwnjVytfL2FPjRjxm2rf7x2jWlYdBvfHu74WTmsVXgprRCM4AumayPWUD4zYvbqI5HWzk_OlbZqWkWwrUAuw5OtNn_isSWca-uiXQv__4cUhzrMU9Jj_wBTvaBgKujivvQ1jZN4K5Ra6t-GbC9hPdQGVeopyUDG38NOu_j8fzrb1wfaypcjEhYoONbiYzI_orbO-hvlAZ7HhmTutBBa94RCG8UkmjuDDawyQze2Pr2ml2gcEkVjNuQq6IpPoiOzt5Ea1JaymVrfTFduQL8ja4H0vGK_I73wFEqZ6O5GxrMBqr-UswypXuMKoijkjhxJc8pT9wCD0l-Dfn1MjtT-lrU	AQDj_u3W6QolyAEkqgxUISDXhpa1JjfG5mw-T3sX1ap3TBr9wiNvpPjjHcNJ_U3sptZ3MFvIuTU2iLBsMMFFI6fwDFXyua-R0kdS0JkJ_bgM6oWPQfvYBEcjSaDBLbNfWEM	2025-11-13 22:49:16.877	{playlist-read-private,playlist-modify-private,playlist-modify-public,user-read-email,user-read-private,playlist-read-collaborative,user-follow-read,app-remote-control,streaming,user-follow-modify,user-modify-playback-state,user-library-read,user-library-modify,user-read-playback-state,user-read-currently-playing,user-read-recently-played,user-read-playback-position,user-top-read}
cmhy08038000009eh0ad7goa1	mbarkus@gmail.com	Markus Barkus	\N	$2b$12$6uO0naa6JBv1aPIoUTFpve0VZ9qoTDM32gF6.rFUe0KFrxBO8KjHK	2025-11-13 22:32:13.172	2025-11-13 22:32:13.172	\N	\N	\N	\N	{}
\.


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: album_artists album_artists_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.album_artists
    ADD CONSTRAINT album_artists_pkey PRIMARY KEY (id);


--
-- Name: albums albums_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.albums
    ADD CONSTRAINT albums_pkey PRIMARY KEY (id);


--
-- Name: artist_preferences artist_preferences_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.artist_preferences
    ADD CONSTRAINT artist_preferences_pkey PRIMARY KEY (id);


--
-- Name: artists artists_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.artists
    ADD CONSTRAINT artists_pkey PRIMARY KEY (id);


--
-- Name: created_playlists created_playlists_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.created_playlists
    ADD CONSTRAINT created_playlists_pkey PRIMARY KEY (id);


--
-- Name: listening_history listening_history_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.listening_history
    ADD CONSTRAINT listening_history_pkey PRIMARY KEY (id);


--
-- Name: playlist_entries playlist_entries_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.playlist_entries
    ADD CONSTRAINT playlist_entries_pkey PRIMARY KEY (id);


--
-- Name: playlist_history playlist_history_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.playlist_history
    ADD CONSTRAINT playlist_history_pkey PRIMARY KEY (id);


--
-- Name: track_artists track_artists_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.track_artists
    ADD CONSTRAINT track_artists_pkey PRIMARY KEY (id);


--
-- Name: tracks tracks_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tracks
    ADD CONSTRAINT tracks_pkey PRIMARY KEY (id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: album_artists_albumId_artistId_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "album_artists_albumId_artistId_key" ON public.album_artists USING btree ("albumId", "artistId");


--
-- Name: album_artists_albumId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "album_artists_albumId_idx" ON public.album_artists USING btree ("albumId");


--
-- Name: album_artists_artistId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "album_artists_artistId_idx" ON public.album_artists USING btree ("artistId");


--
-- Name: albums_name_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX albums_name_idx ON public.albums USING btree (name);


--
-- Name: albums_spotifyId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "albums_spotifyId_idx" ON public.albums USING btree ("spotifyId");


--
-- Name: albums_spotifyId_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "albums_spotifyId_key" ON public.albums USING btree ("spotifyId");


--
-- Name: artist_preferences_artistId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "artist_preferences_artistId_idx" ON public.artist_preferences USING btree ("artistId");


--
-- Name: artist_preferences_playlistHistoryId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "artist_preferences_playlistHistoryId_idx" ON public.artist_preferences USING btree ("playlistHistoryId");


--
-- Name: artist_preferences_userId_artistId_playlistHistoryId_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "artist_preferences_userId_artistId_playlistHistoryId_key" ON public.artist_preferences USING btree ("userId", "artistId", "playlistHistoryId");


--
-- Name: artist_preferences_userId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "artist_preferences_userId_idx" ON public.artist_preferences USING btree ("userId");


--
-- Name: artists_name_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX artists_name_idx ON public.artists USING btree (name);


--
-- Name: artists_spotifyId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "artists_spotifyId_idx" ON public.artists USING btree ("spotifyId");


--
-- Name: artists_spotifyId_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "artists_spotifyId_key" ON public.artists USING btree ("spotifyId");


--
-- Name: created_playlists_spotifyPlaylistId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "created_playlists_spotifyPlaylistId_idx" ON public.created_playlists USING btree ("spotifyPlaylistId");


--
-- Name: created_playlists_userId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "created_playlists_userId_idx" ON public.created_playlists USING btree ("userId");


--
-- Name: listening_history_playedAt_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "listening_history_playedAt_idx" ON public.listening_history USING btree ("playedAt");


--
-- Name: listening_history_trackId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "listening_history_trackId_idx" ON public.listening_history USING btree ("trackId");


--
-- Name: listening_history_userId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "listening_history_userId_idx" ON public.listening_history USING btree ("userId");


--
-- Name: playlist_entries_createdPlaylistId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "playlist_entries_createdPlaylistId_idx" ON public.playlist_entries USING btree ("createdPlaylistId");


--
-- Name: playlist_entries_playlistHistoryId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "playlist_entries_playlistHistoryId_idx" ON public.playlist_entries USING btree ("playlistHistoryId");


--
-- Name: playlist_entries_position_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX playlist_entries_position_idx ON public.playlist_entries USING btree ("position");


--
-- Name: playlist_entries_trackId_createdPlaylistId_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "playlist_entries_trackId_createdPlaylistId_key" ON public.playlist_entries USING btree ("trackId", "createdPlaylistId");


--
-- Name: playlist_entries_trackId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "playlist_entries_trackId_idx" ON public.playlist_entries USING btree ("trackId");


--
-- Name: playlist_entries_trackId_playlistHistoryId_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "playlist_entries_trackId_playlistHistoryId_key" ON public.playlist_entries USING btree ("trackId", "playlistHistoryId");


--
-- Name: playlist_history_capturedAt_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "playlist_history_capturedAt_idx" ON public.playlist_history USING btree ("capturedAt");


--
-- Name: playlist_history_spotifyPlaylistId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "playlist_history_spotifyPlaylistId_idx" ON public.playlist_history USING btree ("spotifyPlaylistId");


--
-- Name: playlist_history_userId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "playlist_history_userId_idx" ON public.playlist_history USING btree ("userId");


--
-- Name: track_artists_artistId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "track_artists_artistId_idx" ON public.track_artists USING btree ("artistId");


--
-- Name: track_artists_trackId_artistId_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "track_artists_trackId_artistId_key" ON public.track_artists USING btree ("trackId", "artistId");


--
-- Name: track_artists_trackId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "track_artists_trackId_idx" ON public.track_artists USING btree ("trackId");


--
-- Name: tracks_albumId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "tracks_albumId_idx" ON public.tracks USING btree ("albumId");


--
-- Name: tracks_name_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX tracks_name_idx ON public.tracks USING btree (name);


--
-- Name: tracks_spotifyId_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX "tracks_spotifyId_idx" ON public.tracks USING btree ("spotifyId");


--
-- Name: tracks_spotifyId_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "tracks_spotifyId_key" ON public.tracks USING btree ("spotifyId");


--
-- Name: users_email_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX users_email_key ON public.users USING btree (email);


--
-- Name: users_spotifyId_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "users_spotifyId_key" ON public.users USING btree ("spotifyId");


--
-- Name: album_artists album_artists_albumId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.album_artists
    ADD CONSTRAINT "album_artists_albumId_fkey" FOREIGN KEY ("albumId") REFERENCES public.albums(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: album_artists album_artists_artistId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.album_artists
    ADD CONSTRAINT "album_artists_artistId_fkey" FOREIGN KEY ("artistId") REFERENCES public.artists(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: artist_preferences artist_preferences_artistId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.artist_preferences
    ADD CONSTRAINT "artist_preferences_artistId_fkey" FOREIGN KEY ("artistId") REFERENCES public.artists(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: artist_preferences artist_preferences_playlistHistoryId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.artist_preferences
    ADD CONSTRAINT "artist_preferences_playlistHistoryId_fkey" FOREIGN KEY ("playlistHistoryId") REFERENCES public.playlist_history(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: artist_preferences artist_preferences_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.artist_preferences
    ADD CONSTRAINT "artist_preferences_userId_fkey" FOREIGN KEY ("userId") REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: created_playlists created_playlists_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.created_playlists
    ADD CONSTRAINT "created_playlists_userId_fkey" FOREIGN KEY ("userId") REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: listening_history listening_history_trackId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.listening_history
    ADD CONSTRAINT "listening_history_trackId_fkey" FOREIGN KEY ("trackId") REFERENCES public.tracks(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: listening_history listening_history_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.listening_history
    ADD CONSTRAINT "listening_history_userId_fkey" FOREIGN KEY ("userId") REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: playlist_entries playlist_entries_createdPlaylistId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.playlist_entries
    ADD CONSTRAINT "playlist_entries_createdPlaylistId_fkey" FOREIGN KEY ("createdPlaylistId") REFERENCES public.created_playlists(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: playlist_entries playlist_entries_playlistHistoryId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.playlist_entries
    ADD CONSTRAINT "playlist_entries_playlistHistoryId_fkey" FOREIGN KEY ("playlistHistoryId") REFERENCES public.playlist_history(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: playlist_entries playlist_entries_trackId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.playlist_entries
    ADD CONSTRAINT "playlist_entries_trackId_fkey" FOREIGN KEY ("trackId") REFERENCES public.tracks(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: playlist_history playlist_history_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.playlist_history
    ADD CONSTRAINT "playlist_history_userId_fkey" FOREIGN KEY ("userId") REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: track_artists track_artists_artistId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.track_artists
    ADD CONSTRAINT "track_artists_artistId_fkey" FOREIGN KEY ("artistId") REFERENCES public.artists(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: track_artists track_artists_trackId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.track_artists
    ADD CONSTRAINT "track_artists_trackId_fkey" FOREIGN KEY ("trackId") REFERENCES public.tracks(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: tracks tracks_albumId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tracks
    ADD CONSTRAINT "tracks_albumId_fkey" FOREIGN KEY ("albumId") REFERENCES public.albums(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- PostgreSQL database dump complete
--

\unrestrict vAjOjzfhNy5gsYneZwZGb72QvjnXadFkvEbswfgS66p8optEdEKPgTmIb4gEnPQ

