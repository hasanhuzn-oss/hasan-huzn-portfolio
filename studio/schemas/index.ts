import type {SchemaTypeDefinition} from 'sanity'
import {portfolioProject} from './portfolioProject'
import {product} from './product'

export const schemaTypes: SchemaTypeDefinition[] = [portfolioProject, product]
