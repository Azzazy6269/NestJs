import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import {validate} from 'uuid'
@Injectable()
export class CustomUuidPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
     if(!validate(value)){
      throw new BadRequestException(`${metadata.type} should be uuid`)
     }
    
    return value;
  }
}