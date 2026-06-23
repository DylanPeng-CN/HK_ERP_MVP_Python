from datetime import datetime

from sqlalchemy.orm import Session

from app.customer_mgmt.models import BusinessLead

SEED_LEADS = [
    {
        "customer_name": "李先生",
        "phone": "13609090905",
        "building_name": "龙湖时代天街 1-02-1001",
        "follow_days": 15,
        "follow_count": 16,
        "appointment_time": datetime(2022, 5, 20, 14, 15, 36),
        "follow_department": "业务一部",
        "follow_user": "业务员/王锤锤",
        "lead_type": "building",
    },
    {
        "customer_name": "张女士",
        "phone": "13800138001",
        "building_name": "华润万象城 A座 1203",
        "follow_days": 8,
        "follow_count": 5,
        "appointment_time": datetime(2022, 6, 1, 10, 0, 0),
        "follow_department": "业务一部",
        "follow_user": "业务员/李小明",
        "lead_type": "building",
    },
    {
        "customer_name": "陈先生",
        "phone": "13900139002",
        "building_name": "太古里 3期 B-501",
        "follow_days": 22,
        "follow_count": 12,
        "appointment_time": datetime(2022, 5, 28, 16, 30, 0),
        "follow_department": "业务二部",
        "follow_user": "业务员/赵小红",
        "lead_type": "building",
    },
    {
        "customer_name": "王女士",
        "phone": "13700137003",
        "building_name": "IFS国际金融中心 88层",
        "follow_days": 3,
        "follow_count": 2,
        "appointment_time": datetime(2022, 6, 10, 9, 0, 0),
        "follow_department": "业务二部",
        "follow_user": "业务员/周大伟",
        "lead_type": "building",
    },
    {
        "customer_name": "刘先生",
        "phone": "13500135004",
        "building_name": "业务一部 · 季度汇总线索",
        "follow_days": 30,
        "follow_count": 20,
        "appointment_time": datetime(2022, 6, 15, 11, 0, 0),
        "follow_department": "业务一部",
        "follow_user": "部门负责人/张经理",
        "lead_type": "department",
    },
    {
        "customer_name": "赵女士",
        "phone": "13400134005",
        "building_name": "业务一部 · 新客户跟进",
        "follow_days": 5,
        "follow_count": 3,
        "appointment_time": datetime(2022, 6, 8, 14, 0, 0),
        "follow_department": "业务一部",
        "follow_user": "部门负责人/张经理",
        "lead_type": "department",
    },
    {
        "customer_name": "孙先生",
        "phone": "13300133006",
        "building_name": "业务二部 · 重点项目",
        "follow_days": 18,
        "follow_count": 9,
        "appointment_time": datetime(2022, 6, 12, 15, 30, 0),
        "follow_department": "业务二部",
        "follow_user": "部门负责人/李总监",
        "lead_type": "department",
    },
    {
        "customer_name": "周女士",
        "phone": "13200132007",
        "building_name": "业务二部 · 续约客户",
        "follow_days": 12,
        "follow_count": 7,
        "appointment_time": datetime(2022, 6, 18, 10, 30, 0),
        "follow_department": "业务二部",
        "follow_user": "部门负责人/李总监",
        "lead_type": "department",
    },
    {
        "customer_name": "吴先生",
        "phone": "13100131008",
        "building_name": "个人跟进 · 龙湖天街回访",
        "follow_days": 7,
        "follow_count": 4,
        "appointment_time": datetime(2022, 6, 5, 13, 0, 0),
        "follow_department": "业务一部",
        "follow_user": "业务员/王锤锤",
        "lead_type": "personal",
    },
    {
        "customer_name": "郑女士",
        "phone": "13000130009",
        "building_name": "个人跟进 · 万象城量尺预约",
        "follow_days": 2,
        "follow_count": 1,
        "appointment_time": datetime(2022, 6, 20, 9, 30, 0),
        "follow_department": "业务一部",
        "follow_user": "业务员/王锤锤",
        "lead_type": "personal",
    },
    {
        "customer_name": "钱先生",
        "phone": "15900159010",
        "building_name": "个人跟进 · IFS方案沟通",
        "follow_days": 10,
        "follow_count": 6,
        "appointment_time": datetime(2022, 6, 22, 16, 0, 0),
        "follow_department": "业务二部",
        "follow_user": "业务员/赵小红",
        "lead_type": "personal",
    },
    {
        "customer_name": "冯女士",
        "phone": "15800158011",
        "building_name": "个人跟进 · 太古里签约前确认",
        "follow_days": 4,
        "follow_count": 2,
        "appointment_time": datetime(2022, 6, 25, 11, 30, 0),
        "follow_department": "业务二部",
        "follow_user": "业务员/周大伟",
        "lead_type": "personal",
    },
]


def seed_business_leads(db: Session) -> None:
    if db.query(BusinessLead).count() > 0:
        return

    for row in SEED_LEADS:
        db.add(BusinessLead(**row))

    db.commit()
