-- Consolidate authenticated reads without changing administrator write access.
ALTER POLICY "Authenticated can read videos"
ON public.transformador_videos
TO authenticated
USING (
  active = true
  OR (SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role))
);

DROP POLICY "Admins manage videos" ON public.transformador_videos;

CREATE POLICY "Admins insert videos"
ON public.transformador_videos
FOR INSERT TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)));

CREATE POLICY "Admins update videos"
ON public.transformador_videos
FOR UPDATE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)));

CREATE POLICY "Admins delete videos"
ON public.transformador_videos
FOR DELETE TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)));
