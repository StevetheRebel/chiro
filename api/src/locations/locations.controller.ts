import { Controller, Get, Query } from '@nestjs/common';
import { ListLocationsDto } from './list-locations.dto';
import { LocationsService } from './locations.service';

// Public: the sign-up form needs it before anyone has an account.
@Controller('locations')
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  @Get()
  list(@Query() query: ListLocationsDto) {
    return this.locationsService.list(query.parentId);
  }
}
