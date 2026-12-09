import { ApprovalStatus, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const technologyPublicSelect = {
  name: true,
  slug: true,
  _count: {
    select: {
      projects: {
        where: {
          project: {
            is: {
              approvalStatus: ApprovalStatus.PUBLISHED,
            },
          },
        },
      },
    },
  },
} satisfies Prisma.TechnologySelect;

/**
 * Lists technologies with the count of their published projects.
 * Technologies with zero published projects are excluded by default.
 */
export async function listTechnologies({
  includeEmpty = false,
}: {
  includeEmpty?: boolean;
} = {}) {
  const where: Prisma.TechnologyWhereInput = includeEmpty
    ? {}
    : {
        projects: {
          some: {
            project: {
              is: {
                approvalStatus: ApprovalStatus.PUBLISHED,
              },
            },
          },
        },
      };

  const technologies = await prisma.technology.findMany({
    where,
    orderBy: {
      name: "asc",
    },
    take: 200,
    select: technologyPublicSelect,
  });

  return technologies.map((technology) => ({
    name: technology.name,
    slug: technology.slug,
    projectCount: technology._count.projects,
  }));
}
