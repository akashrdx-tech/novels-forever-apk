CREATE TABLE public.app_stats (
  id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  install_count bigint NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.app_stats TO anon, authenticated;
GRANT ALL ON public.app_stats TO service_role;

ALTER TABLE public.app_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read install count" ON public.app_stats
  FOR SELECT TO anon, authenticated USING (true);

INSERT INTO public.app_stats (id, install_count) VALUES (1, 0);

CREATE OR REPLACE FUNCTION public.increment_install_count()
RETURNS bigint
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  UPDATE public.app_stats
  SET install_count = install_count + 1, updated_at = now()
  WHERE id = 1
  RETURNING install_count;
$$;

REVOKE EXECUTE ON FUNCTION public.increment_install_count() FROM public;
GRANT EXECUTE ON FUNCTION public.increment_install_count() TO anon, authenticated, service_role;