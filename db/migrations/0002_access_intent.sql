-- What an early-access request is for: general access, or a dedicated server.
alter table access_requests add column if not exists intent text not null default 'early-access';
