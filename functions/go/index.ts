export const onRequestGet = async (): Promise<Response> => {
  return new Response(null, {
    status: 302,
    headers: {
      Location: '/deals/',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store',
    },
  });
};
