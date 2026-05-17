/* PLAN MONTHS */

export const planDuration = {
  monthly: 1,

  "3months": 3,

  "6months": 6,
};

/* CALCULATE MEMBER DATA */

export const calculateMemberData = (member) => {
  /* START DATE */

  const startDate = new Date();

  /* END DATE */

  const endDate = new Date();

  endDate.setMonth(endDate.getMonth() + planDuration[member.plan]);

  /* REMAINING DAYS */

  const remainingDays = Math.ceil(
    (endDate - startDate) / (1000 * 60 * 60 * 24)
  );

  /* STATUS */

  const status = remainingDays > 0 ? "active" : "inactive";

  return {
    ...member,

    startDate: startDate.toISOString(),

    endDate: endDate.toISOString(),

    remainingDays,

    status,
  };
};
export const updateMemberStatus = (member) => {
  /* NO END DATE */

  if (!member.endDate) {
    return {
      ...member,

      remainingDays: 0,

      status: "inactive",
    };
  }

  const today = new Date();

  const endDate = new Date(member.endDate);

  /* REMOVE TIME */

  today.setHours(0, 0, 0, 0);

  endDate.setHours(0, 0, 0, 0);

  /* REMAINING DAYS */

  let remainingDays = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));

  /* NO NEGATIVE */

  if (remainingDays < 0) {
    remainingDays = 0;
  }

  return {
    ...member,

    remainingDays,

    status: remainingDays > 0 ? "active" : "inactive",
  };
};

export const renewMembership = (member) => {
  return calculateMemberData(member);
};
