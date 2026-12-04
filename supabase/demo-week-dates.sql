-- Run in the Supabase SQL Editor to move the sample inventory expiry dates
-- into the week of the Tuesday, December 1, 2026 demo. Stock and prices are
-- left unchanged.
begin;

with demo_dates (id, best_by_date, tag_label) as (
  values
    ('turkey-pesto-sandwich', date '2026-12-01', 'Expires Tuesday'),
    ('california-roll', date '2026-12-01', '50% off'),
    ('cold-brew-coffee', date '2026-12-01', 'Free'),
    ('mixed-fruit-cup', date '2026-12-01', 'Buy 1 get 1'),
    ('caesar-salad', date '2026-12-02', 'Expires Wednesday'),
    ('greek-yogurt-parfait', date '2026-12-01', 'Expires Tuesday'),
    ('chocolate-milk', date '2026-12-05', 'In stock'),
    ('hummus-pita', date '2026-12-02', '50% off'),
    ('chicken-caesar-wrap', date '2026-12-03', 'In stock'),
    ('green-smoothie', date '2026-12-01', 'Expires Tuesday'),
    ('apple-slices', date '2026-12-04', 'In stock'),
    ('spicy-tuna-roll', date '2026-12-01', 'Free'),
    ('garden-salad', date '2026-12-02', 'Expires Wednesday'),
    ('pretzel-bites', date '2026-12-02', '50% off'),
    ('banana', date '2026-12-03', 'In stock'),
    ('sparkling-water', date '2026-12-06', 'In stock')
)
update public.products as products
set
  best_by = ((demo_dates.best_by_date + time '21:00') at time zone 'America/Los_Angeles'),
  tag_label = demo_dates.tag_label
from demo_dates
where products.id = demo_dates.id;

commit;
