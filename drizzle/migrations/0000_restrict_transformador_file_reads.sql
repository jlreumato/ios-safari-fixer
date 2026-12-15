-- Keep the bucket private and leave upload/update/delete permissions unchanged.
ALTER POLICY "Transformador videos readable"
ON storage.objects
TO authenticated
USING (
  bucket_id = 'transformador'
  AND (
    owner_id = (SELECT auth.uid()::text)
    OR (SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role))
  )
);
