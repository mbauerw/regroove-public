import { PlaylistTopArtists } from "@/types";

interface PlaylistTopArtistsTableProps {
  topArtists: PlaylistTopArtists;
}

const PlaylistTopArtistsTable = ({ topArtists }: PlaylistTopArtistsTableProps) => {
  return (
    <div className="bg-gradient-to-b from-indigo-800 via-black to-black rounded-lg shadow overflow-hidden">
      {topArtists && topArtists.artists.length > 0 && (
        <div className="rounded-lg shadow overflow-hidden">
          <div className="px-6 pt-8 pb-4 border-b border-neutral-500">
            <h3 className="text-4xl font-bold text-gray-300">
              Playlist Top Artists 
            </h3>
            <p className="text-sm text-gray-400">
              Most featured artists in this playlist
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-transparent">
              <thead className="bg-transparent border-b border-neutral-500">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rank
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Artist Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Track Count
                  </th>
                </tr>
              </thead>
              <tbody className="bg-transparent divide-y divide-transparent">
                {topArtists.artists.map((artist, index) => {
                  const count = topArtists.counts.get(artist.id) || 0;
                  return (
                    <tr key={artist.id} className="hover:bg-indigo-950">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-200">
                        #{index + 1}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200">
                        {artist.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <span className="inline-flex px-3 py-1 text-sm font-semibold rounded-full bg-blue-100 text-blue-800">
                          {count} {count === 1 ? 'track' : 'tracks'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlaylistTopArtistsTable;