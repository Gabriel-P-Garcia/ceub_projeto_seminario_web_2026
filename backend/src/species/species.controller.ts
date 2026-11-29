import { Controller, Get, NotFoundException, Param, Query } from "@nestjs/common";
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from "@nestjs/swagger";
import { PrismaService } from "../prisma/prisma.service";
import { ListSpeciesDto } from "./dto/list-species.dto";

@ApiTags("Espécies")
@Controller("species")
export class SpeciesController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  @ApiOperation({ summary: "Listar espécies com paginação" })
  @ApiQuery({ name: "limit", required: false, type: Number, minimum: 1, maximum: 100 })
  @ApiQuery({ name: "offset", required: false, type: Number, minimum: 0 })
  @ApiResponse({ status: 200, description: "Espécies encontradas." })
  list(@Query() query: ListSpeciesDto) {
    return this.prisma.species.findMany({
      take: query.limit,
      skip: query.offset,
      orderBy: { name: "asc" },
    });
  }

  @Get(":id")
  @ApiOperation({ summary: "Consultar espécie por identificador" })
  @ApiResponse({ status: 200, description: "Espécie encontrada." })
  @ApiResponse({ status: 404, description: "Espécie não encontrada." })
  async findOne(@Param("id") id: string) {
    const species = await this.prisma.species.findUnique({ where: { id } });
    if (!species) throw new NotFoundException("Espécie não encontrada.");
    return species;
  }
}
