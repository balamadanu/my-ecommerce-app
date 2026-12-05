from app.database.connection import SessionLocal
from app.entity.models.menu_category import MenuCategory


menu_items = [
    ("Dashboard", "grid-1x2", "/dashboard"),
    ("Students", "people", "/students"),
    ("Teachers", "person-workspace", "/teachers"),
    ("Classes", "mortarboard", "/classes"),
    ("Sections", "diagram-3", "/sections"),
    ("Subjects", "book", "/subjects"),
    ("Parents", "people-fill", "/parents"),
    ("Attendance", "calendar-check", "/attendance"),
    ("Examinations", "journal-bookmark", "/examinations"),
    ("Fees & Payments", "cash-coin", "/fees"),
    ("Timetable", "calendar-event", "/timetable"),
    ("Reports", "bar-chart", "/reports"),
    ("User Management", "person-gear", "/users"),
    ("Academic Years", "calendar-range", "/academic-years"),
    ("Settings", "gear", "/settings"),
]


def seed_menu():
    db = SessionLocal()

    try:
        for order, item in enumerate(menu_items, start=1):
            name, icon, route = item

            existing = (
                db.query(MenuCategory)
                .filter(MenuCategory.route_path == route)
                .first()
            )

            if not existing:
                db.add(
                    MenuCategory(
                        category_name=name,
                        icon_name=icon,
                        route_path=route,
                        display_order=order,
                        is_active=True,
                    )
                )

        db.commit()
        print("Menu categories inserted successfully.")

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()


if __name__ == "__main__":
    seed_menu()