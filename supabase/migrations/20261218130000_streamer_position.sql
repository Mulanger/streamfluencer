-- Order of the streamer "stories" row (design order: Mira, Kai, Theo, Jay, Lina, Erik).
alter table public.streamers add column if not exists position int not null default 0;

update public.streamers set position = v.position
from (values ('mira', 1), ('kai', 2), ('theo', 3), ('jay', 4), ('lina', 5), ('erik', 6)) as v(id, position)
where public.streamers.id = v.id;
